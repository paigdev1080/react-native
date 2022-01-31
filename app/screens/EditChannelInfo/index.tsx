import React, { useCallback, useState } from 'react'
import { TouchableOpacity } from 'react-native'
import { useMutation, useQuery } from '@apollo/client'

import isEmpty from 'lodash/isEmpty'

import deleteChannelMutation from 'graphql/mutations/chat/deleteChannel.graphql'
import updateChannelMutation from 'graphql/mutations/chat/updateChannel.graphql'
import chatChannelQuery from 'graphql/queries/chat/channel.graphql'

import { UploadPhotoType } from 'services/api/handlers/uploader'
import t, { useScopedI18n } from 'services/i18n'
import Shared from 'services/shared'
import { showError, showSuccess } from 'services/toast'

import Utils from 'utils'

import { Divider, TextControl } from 'screens/CreateChannel/styles'

import CustomPhotoPicker from 'components/blocks/CustomPhotoPicker'
import CustomSetNewPhoto from 'components/blocks/CustomSetNewPhoto'
import { Column, Row, Text } from 'components/ui'

type Props = {
  channelId: string
  onDeleteChannel: () => void
  channelName: string
  onChangeChannelName: (value) => void
}

type Photo = {
  file: App.File | null
  fileUri: App.File['uri'] | null
}
enum UrlType {
  AvatarUrl = 'avatarUrl',
  BackgroundUrl = 'backgroundUrl',
}

function EditChannelInfoScreen({
  channelId,
  channelName,
  onChangeChannelName,
  onDeleteChannel,
}: Props) {
  const [description, setDescription] = useState(undefined) as any

  const [photo, setPhoto] = useState<Photo>({ file: null, fileUri: null })

  const s = useScopedI18n('header.userGroupProfile')

  const { data: channelData } = useQuery(chatChannelQuery, {
    variables: { channelId },
    skip: !channelId,
  })

  const [updateChannel] = useMutation(updateChannelMutation, {
    // onCompleted: (data) => {
    //   openConversation(data.updateChannel.id)
    // },
  })

  const [deleteChannel] = useMutation(deleteChannelMutation, {
    update: (cache, { data }) => {
      if (data.deleteChannel.ok) {
        onDeleteChannel()
      }
    },
  })

  const handleUpdate = useCallback(
    async ({ file, urlType }: { file: Photo['file'] | null; urlType?: UrlType }) => {
      const variables: {
        channelId: string | undefined
        avatarUrl?: string | null
        backgroundUrl?: string | null
      } = { channelId }

      if (file && channelId) {
        try {
          if (urlType === UrlType.AvatarUrl) {
            const response = await Shared.getApi().uploader.uploadPhoto({
              image: file,
              type: UploadPhotoType.ProfilePhoto,
            })

            if (response.ok) {
              variables[urlType] = response.url
            } else {
              showError({
                title: t('common.toastMessage.error.title'),
                message: response.message,
              })
            }
          } else if (urlType === UrlType.BackgroundUrl) {
            const response = await Shared.getApi().uploader.uploadPhoto({
              image: file,
              entityId: channelId,
              type: UploadPhotoType.ChannelBackground,
            })

            if (response.ok) {
              variables[urlType] = response.url
            } else {
              showError({
                title: t('common.toastMessage.error.title'),
                message: response.message,
              })
            }
          }
        } catch (error) {
          showError({
            title: t('common.toastMessage.error.title'),
            message: Utils.Error.formatMessage(error.message),
          })
        }
      } else if (urlType) {
        variables[urlType] = null
      }

      if (isEmpty(variables)) {
        return
      }

      try {
        await updateChannel({ variables })

        showSuccess({
          title: s('toastMessage.channelChanged.title'),
          message: s('toastMessage.channelChanged.message'),
        })
      } catch (error) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [channelId, s, updateChannel],
  )

  const handlePhotoChange = useCallback(
    async (file: Photo['file'], fileUri?: Photo['fileUri']) => {
      setPhoto({ file, fileUri: fileUri || null })
      await handleUpdate({ file, urlType: UrlType.AvatarUrl })
    },
    [handleUpdate],
  )

  const handleDeleteChannel = useCallback(async () => {
    try {
      await deleteChannel({ variables: { channelId } })
    } catch (error) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [channelId, deleteChannel])

  return (
    <Column stretch>
      <Row mb={5} mt={5} px={5}>
        <CustomPhotoPicker
          photo={channelData?.channel?.avatar?.medium?.url}
          previewPhoto={photo.fileUri}
          size={50}
          onChange={handlePhotoChange}
        />
        <TextControl
          autoCapitalize="none"
          autoCorrect={false}
          border="1px solid #e6e6e6"
          borderRadius={10}
          height={46}
          left={56 + 32}
          pb={5}
          pl={4}
          placeholder="Enter channel name"
          position="absolute"
          pt={4}
          right={5}
          top={3}
          value={channelName}
          onChangeText={onChangeChannelName}
        />
      </Row>
      <Row px={5}>
        <CustomSetNewPhoto onChange={handlePhotoChange} />
      </Row>
      <Divider border=".5px solid #e8e8e8" mb={5} ml={16} mr={16} />
      <Row>
        <TextControl
          autoCapitalize="none"
          autoCorrect={false}
          border="1px solid #e6e6e6"
          borderRadius={10}
          height={46}
          left={16}
          pb={5}
          pl={4}
          placeholder="Descriptional (optional)"
          position="absolute"
          pt={4}
          right={5}
          top={16}
          value={description}
          onChangeText={setDescription}
        />
      </Row>
      <Row
        bottom={7}
        mx={5}
        position="absolute"
        style={{ height: 42, borderRadius: 8, backgroundColor: '#FEE6E6' }}
      >
        <TouchableOpacity style={{ width: '100%' }} onPress={handleDeleteChannel}>
          <Text
            fontSize={1}
            style={{ color: '#F00000', width: '100%', textAlign: 'center', lineHeight: 36 }}
          >
            Delete channel
          </Text>
        </TouchableOpacity>
      </Row>
    </Column>
  )
}
export default EditChannelInfoScreen
