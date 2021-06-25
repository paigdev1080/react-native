import React, { useCallback, useEffect, useState } from 'react'
import { useMutation } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'

import debounce from 'lodash/debounce'

import createMessageMutation from 'graphql/mutations/chat/createMessage.graphql'

import { ChatAttachmentKind, ChatMessageContentType } from 'constants/enums'

import { searchGifs } from 'services/giphy'

import { Column, FlatList, TextInput } from 'components/ui'

import Item from './Item'

type Props = StackScreenProps<Record<string, any | undefined>>

function GifsSearchScreen({ route }: Props) {
  const [gifs, setGifs] = useState<null | { id: string; images: { original: { url: string } } }[]>(
    null,
  )
  const [searchQuery, setSearchQuery] = useState('')

  const navigation = useNavigation()

  const [createMessage] = useMutation(createMessageMutation)

  const handleChangeText = useCallback(async (value) => {
    setSearchQuery(value)
  }, [])

  const delayedQuery = useCallback(
    debounce(async () => {
      if (searchQuery) {
        const data = await searchGifs(searchQuery)
        setGifs(data)
      }
    }, 1000),
    [searchQuery],
  )

  useEffect(() => {
    delayedQuery()
    return delayedQuery.cancel
  }, [searchQuery, delayedQuery])

  const handlePressItem = useCallback(
    (url) => async () => {
      if (route.params?.channelId) {
        await createMessage({
          variables: {
            channelId: route.params.channelId,
            attachments: [{ url, kind: ChatAttachmentKind.Image }],
            contentType: ChatMessageContentType.Attachment,
          },
        })
        navigation.goBack()
      }
    },
    [createMessage, navigation, route.params?.channelId],
  )

  return (
    <Column>
      <TextInput onChange={handleChangeText} />
      {gifs && (
        <FlatList
          data={gifs}
          renderItem={({ item }) => {
            const { images, id } = item
            return (
              <Item
                key={id}
                url={images.original.url}
                onPress={handlePressItem(images.original.url)}
              />
            )
          }}
        />
      )}
    </Column>
  )
}

export default GifsSearchScreen
