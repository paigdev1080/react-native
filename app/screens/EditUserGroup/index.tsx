import React, { useCallback, useEffect, useState } from 'react'
import { useMutation, useQuery } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'

import CheckmarkIcon from 'assets/images/checkmark.svg'

import updateChannelMutation from 'graphql/mutations/chat/updateChannel.graphql'
import chatChannelQuery from 'graphql/queries/chat/channel.graphql'

import { CHANNEL_NAME_MIN_LENGTH } from 'constants/values'

import { UploadPhotoType } from 'services/api/handlers/uploader'
import { useApp } from 'services/app'
import t, { useScopedI18n } from 'services/i18n'
import Shared from 'services/shared'
import { showError } from 'services/toast'

import Utils from 'utils'

import { SeparationLine, TextInput } from 'components/blocks'
import CustomPhotoPicker from 'components/blocks/CustomPhotoPicker'
import { LoaderModal } from 'components/blocks/modals'
import { Column, Row } from 'components/ui'

import { ActionButton } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  route: {
    params?: {
      channelId?: string
    }
  }
  onSave?: (channelId?: string) => void
}

function EditUserGroup({ onSave, route }: Props) {
  const [loading, setLoading] = useState(false)
  const [fileURI, setFileURI] = useState<string | undefined | null>(undefined)
  const [pictureFile, setPictureFile] = useState<App.File | undefined | null>()
  const [name, setName] = useState<string | undefined>(undefined)
  const [description, setDescription] = useState<string | undefined>(undefined)

  const navigation = useNavigation<any>()
  const s = useScopedI18n('screen.createConversation')
  const { viewer } = useApp()

  const channelId = route.params?.channelId

  const [updateChannel] = useMutation(updateChannelMutation)
  const { data: channelData } = useQuery(chatChannelQuery, {
    variables: { channelId },
    fetchPolicy: 'cache-and-network',
    skip: !channelId,
  })

  const channel = channelData?.channel

  useEffect(() => {
    if (!channelData?.channel || !viewer) return

    setName(Utils.Chat.getConversationName(channelData.channel, viewer as any))
    setDescription(channelData?.channel?.description)
    setFileURI(channelData?.channel?.avatar?.medium?.url)
  }, [channelData, viewer])

  const handlePhotoChange = useCallback((file: App.File | null, uri?: string | null) => {
    setPictureFile(file)
    setFileURI(uri)
  }, [])

  const save = useCallback(async () => {
    if (!channel?.id) return

    if (!name || name.length < CHANNEL_NAME_MIN_LENGTH) {
      // TODO: temp solution, cause we don't have properly setup form here
      showError({
        title: t('common.toastMessage.error.title'),
        message: `Channel name should contain at least ${CHANNEL_NAME_MIN_LENGTH} characters`,
      })
      return
    }

    try {
      setLoading(true)
      const variables: Record<string, any> = {
        channelId: channel.id,
        name,
        description,
      }

      if (pictureFile) {
        const response = await Shared.getApi().uploader.uploadPhoto({
          image: pictureFile,
          type: UploadPhotoType.ProfilePhoto,
        })

        if (response.url) {
          variables.avatarUrl = response.url
        }
      } else if (!fileURI) {
        variables.avatarUrl = null
      }

      await updateChannel({
        variables,
      })

      setLoading(false)
      onSave?.(channel.id)
    } catch (error: any) {
      setLoading(false)
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [channel, name, fileURI, description, pictureFile, updateChannel, onSave])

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
    <Column backgroundColor="primary" p={5}>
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
      <LoaderModal visible={loading} />
    </Column>
  )
}

export default EditUserGroup
