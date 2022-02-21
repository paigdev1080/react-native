import React, { useCallback, useState } from 'react'
import { useMutation } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import map from 'lodash/map'

import { checkmarkIcon } from 'assets/images'

import createChannelMutation from 'graphql/mutations/chat/createChannel.graphql'
import updateChannelMutation from 'graphql/mutations/chat/updateChannel.graphql'

import { ChatChannelKind } from 'constants/values'

import { UploadPhotoType } from 'services/api/handlers/uploader'
import t, { useScopedI18n } from 'services/i18n'
import Shared from 'services/shared'
import { showError } from 'services/toast'

import Utils from 'utils'

import {
  FloatingButton,
  SelectableContactList,
  SeparationLine,
  SeparationTextLine,
  TextInput,
} from 'components/blocks'
import CustomPhotoPicker from 'components/blocks/CustomPhotoPicker'
import { Column } from 'components/ui'

import { ContentRow, HeaderContainer } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  route: {
    params?: {
      members?: Api.Contact[]
    }
  }
  onOpenConversation: (channel?: Api.ChatChannel) => void
}

function CreateGroupScreen({ onOpenConversation, route }: Props) {
  const s = useScopedI18n('screen.createConversation')
  const kind = ChatChannelKind.Group
  const members = route.params?.members
  const [fileURI, setFileURI] = useState<string | undefined | null>()
  const [pictureFile, setPictureFile] = useState<App.File | undefined | null>()
  const [name, setName] = useState<string>()
  const [desc, setDesc] = useState<string>()

  const handlePhotoChange = useCallback((file: App.File | null, uri?: string | null) => {
    setPictureFile(file)
    setFileURI(uri)
  }, [])

  const [createChannel] = useMutation(createChannelMutation, {
    onCompleted: (result) => {
      onOpenConversation(result.createChannel)
    },
  })

  const [updateChannel] = useMutation(updateChannelMutation)

  const create = useCallback(
    async (usersIds) => {
      try {
        // TODO: куда вынести эту логику?
        const result = await createChannel({
          variables: {
            kind,
            name,
            description: desc,
            participants: map(usersIds, (userId) => ({ userId })),
          },
        })

        let channel: Api.ChatChannel = result?.data?.createChannel
        if (!channel) return

        if (pictureFile) {
          const response = await Shared.getApi().uploader.uploadPhoto({
            image: pictureFile,
            type: UploadPhotoType.ProfilePhoto,
          })

          if (response.url) {
            const updateChannelResult = await updateChannel({
              variables: {
                channelId: channel.id,
                avatarUrl: response.url,
              },
            })
            channel = updateChannelResult?.data?.updateChannel
          }
        }
      } catch (error) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [kind, createChannel, name, desc, pictureFile, updateChannel],
  )

  const handleCreate = useCallback(() => {
    const userIds = route.params?.members?.map((contact) => contact.user?.id)
    create(userIds)
  }, [route.params?.members, create])

  const membersLabel =
    members?.length === 1 ? `${members?.length} member` : `${members?.length} members`

  return (
    <Column stretch>
      <HeaderContainer>
        <ContentRow>
          <CustomPhotoPicker previewPhoto={fileURI} size={56} onChange={handlePhotoChange} />
          <TextInput
            ml={5}
            placeholder={s('form.label.groupName')}
            value={name}
            onChangeText={setName}
          />
        </ContentRow>
        <SeparationLine my={5} />
        <TextInput placeholder={s('form.label.description')} value={desc} onChangeText={setDesc} />
      </HeaderContainer>
      <SeparationTextLine text={membersLabel} />
      <SelectableContactList contacts={members || []} selectable={false} />
      <FloatingButton
        bottom={9}
        disabled={!name || name.length < 4}
        icon={checkmarkIcon}
        iconSize={16}
        onPress={handleCreate}
      />
    </Column>
  )
}

export default CreateGroupScreen
