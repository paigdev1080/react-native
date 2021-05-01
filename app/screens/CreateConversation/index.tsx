import React, { useCallback, useEffect, useState } from 'react'
import { useMutation, useQuery } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'

import assign from 'lodash/assign'
import concat from 'lodash/concat'
import isEmpty from 'lodash/isEmpty'
import map from 'lodash/map'
import without from 'lodash/without'

import { listSelectionIcon } from 'assets/images'

import createChannelMutation from 'graphql/mutations/chat/createChannel.graphql'
import contactsQuery from 'graphql/queries/contacts.graphql'

import { ChatChannelKind, ChatChannelVisibility } from 'constants/values'

import t, { useScopedI18n } from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'
import { showError } from 'services/toast'

import Utils from 'utils'

import { Button, Column, HeaderButton, Icon } from 'components/ui'

import List from './List'
import { Footer } from './styles'

type Props = {
  onOpenConversation: (channel: Api.ChatChannel) => void
}

function CreateConversationScreen({ onOpenConversation }: Props) {
  const [kind, setKind] = useState(ChatChannelKind.Direct)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const s = useScopedI18n('screen.createConversation')
  const navigation = useNavigation()
  const selectable = kind === ChatChannelKind.Group

  const [createChannel] = useMutation(createChannelMutation, {
    onCompleted: (data) => {
      onOpenConversation(data.createChannel)
    },
  })

  const { data } = useQuery(contactsQuery, {
    variables: { limit: 10, sort: { column: 'login', order: 'asc' } },
    fetchPolicy: 'cache-and-network',
  })

  const openConversation = useCallback(
    async (usersIds) => {
      try {
        await createChannel({
          variables: assign(
            {
              kind,
              name: null,
              participants: map(usersIds, (userId) => ({ userId })),
            },
            kind === ChatChannelKind.Group && {
              visibility: ChatChannelVisibility.Private,
            },
          ),
        })
      } catch (error) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [kind, createChannel],
  )

  const handleItemPress = useCallback(
    (userId) => {
      openConversation([userId])
    },
    [openConversation],
  )

  const handleItemToggleSelection = useCallback((userId, selected) => {
    setSelectedIds((prevState) =>
      selected ? concat(prevState, userId) : without(prevState, userId),
    )
  }, [])

  const toggleMode = useCallback(() => {
    setKind((prevState) =>
      prevState === ChatChannelKind.Direct ? ChatChannelKind.Group : ChatChannelKind.Direct,
    )
  }, [])

  useEffect(() => {
    navigation.setOptions({
      title: selectable ? s('phrase.newGroup') : s('phrase.newMessage'),
      description: selectable ? s('phrase.contact', { count: selectedIds.length }) : '',

      renderRightAccessory: ({ tintColor, activeTintColor }) => {
        const color = selectable ? activeTintColor : tintColor

        return (
          <HeaderButton onPress={toggleMode}>
            <Icon glyph={listSelectionIcon} height={12} tintColor={color} width={18} />
          </HeaderButton>
        )
      },
    })
  }, [selectedIds, selectable, navigation, s, toggleMode])

  const handleCreate = useCallback(() => {
    openConversation(selectedIds)
  }, [selectedIds, openConversation])

  return (
    <Column stretch>
      <List
        contacts={data?.contacts?.rows || []}
        selectable={selectable}
        selectedIds={selectedIds}
        onItemPress={handleItemPress}
        onItemToggleSelection={handleItemToggleSelection}
      />

      {selectable && !isEmpty(selectedIds) && (
        <Footer p={5}>
          <SafeAreaView bottom>
            <Button title={s('button.create')} onPress={handleCreate} />
          </SafeAreaView>
        </Footer>
      )}
    </Column>
  )
}

export default CreateConversationScreen
