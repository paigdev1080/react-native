import React, { useCallback, useEffect, useState } from 'react'
import { useMutation, useQuery } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'

import CheckmarkIcon from 'assets/images/checkmark.svg'

import updateChannelMutation from 'graphql/mutations/chat/updateChannel.graphql'
import chatChannelQuery from 'graphql/queries/chat/channel.graphql'

import { UploadPhotoType } from 'services/api/handlers/uploader'
import { useApp } from 'services/app'
import t, { useScopedI18n } from 'services/i18n'
import Shared from 'services/shared'
import { showError } from 'services/toast'

import Utils from 'utils'

import { SeparationLine, TextInput } from 'components/blocks'
import CustomPhotoPicker from 'components/blocks/CustomPhotoPicker'
import { Column, Row } from 'components/ui'

import { ActionButton } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  route: {
    params?: {
      channelId?: number
    }
  }
  onSave?: (channelId?: number) => void
}

function EditUserGroup({ onSave, route }: Props) {
  const navigation = useNavigation<any>()
  const s = useScopedI18n('screen.createConversation')
  const { viewer } = useApp()

  const channelId = route.params?.channelId

  const { data: cData } = useQuery(chatChannelQuery, {
    variables: { channelId },
    fetchPolicy: 'cache-and-network',
    skip: !channelId,
  })

  const channel = cData?.channel
  const channelName = Utils.Chat.getConversationName(channel, viewer as any)

  const [fileURI, setFileURI] = useState<string | undefined | null>(channel?.avatar?.medium?.url)
  const [pictureFile, setPictureFile] = useState<App.File | undefined | null>()
  const [name, setName] = useState<string>(channelName)
  const [description, setDescription] = useState<string>(channel?.description)

  const [updateChannel] = useMutation(updateChannelMutation)

  const handlePhotoChange = useCallback((file: App.File | null, uri?: string | null) => {
    setPictureFile(file)
    setFileURI(uri)
  }, [])

  const save = useCallback(async () => {
    try {
      await updateChannel({
        variables: {
          channelId,
          name,
          description,
          avatarUrl: fileURI,
        },
      })

      if (channelId && pictureFile) {
        const response = await Shared.getApi().uploader.uploadPhoto({
          image: pictureFile,
          type: UploadPhotoType.ProfilePhoto,
        })

        if (response.url) {
          await updateChannel({
            variables: {
              channelId,
              avatarUrl: response.url,
            },
          })
        }
      }

      onSave?.(channelId)
    } catch (error: any) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [channelId, name, description, fileURI, pictureFile, updateChannel, onSave])

  useEffect(() => {
    navigation.setOptions({
      renderAccessory: ({ activeTintColor }) => (
        <ActionButton
          mr={6}
          onPress={() => {
            save()
          }}
        >
          <CheckmarkIcon fill={activeTintColor} height={13} width={17} />
        </ActionButton>
      ),
    })
  }, [navigation, save])

  return (
    <Column stretch>
      <Column p={5}>
        <Row alignCenter>
          <CustomPhotoPicker previewPhoto={fileURI} size={56} onChange={handlePhotoChange} />
          <TextInput
            ml={5}
            placeholder={s('form.label.groupName')}
            value={name}
            onChangeText={setName}
          />
        </Row>
        <SeparationLine my={5} />
        <TextInput
          placeholder={s('form.label.description')}
          value={description}
          onChangeText={setDescription}
        />
      </Column>
    </Column>
  )
}

export default EditUserGroup
