import React, { useCallback, useEffect, useState } from 'react'
import { TouchableOpacity } from 'react-native'
import { useMutation, useQuery } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'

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

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onDeleteChannel: () => void
}

type Photo = {
  file: App.File | null
  fileUri: App.File['uri'] | null
}
enum UrlType {
  AvatarUrl = 'avatarUrl',
  BackgroundUrl = 'backgroundUrl',
}

function EditChannelInfoScreen({ route, onDeleteChannel }: Props) {
  const channelId = route.params?.channelId

  const [name, setName] = useState<string | undefined>(undefined)
  const [description, setDescription] = useState<string | undefined>(undefined)
  const [photo, setPhoto] = useState<Photo>({ file: null, fileUri: null })

  const navigation = useNavigation()
  const s = useScopedI18n('header.userGroupProfile')

  const { data: channelData } = useQuery(chatChannelQuery, {
    variables: { channelId },
    skip: !channelId,
  })

  const [updateChannel] = useMutation(updateChannelMutation)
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
      await deleteChannel({ variables: { id: channelId } })
    } catch (error) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [channelId, deleteChannel])

  useEffect(() => {
    if (!channelData) return

    setName(channelData.channel?.name)
    setDescription(channelData.channel?.description)
  }, [channelData])

  useEffect(() => {
    navigation.setOptions({
      onDone: async () => {
        if (!channelId) return

        try {
          await updateChannel({
            variables: { channelId, name, description },
          })

          // TODO: use proper translation keys
          showSuccess({
            title: t('header.userGroupProfile.toastMessage.channelChanged.title'),
            message: t('header.userGroupProfile.toastMessage.channelChanged.message'),
          })
        } catch (error) {
          showError({
            title: t('common.toastMessage.error.title'),
            message: Utils.Error.formatMessage(error.message),
          })
        }
      },
    })
  }, [channelId, description, name, navigation, updateChannel])

  return (
    <Column stretch>
      <Row mb={5} mt={5} px={5} alignCenter>
        <CustomPhotoPicker
          photo={channelData?.channel?.avatar?.medium?.url}
          previewPhoto={photo.fileUri}
          size={56}
          onChange={handlePhotoChange}
        />
        <TextControl
          autoCapitalize="none"
          autoCorrect={false}
          border="1px solid #e6e6e6"
          borderRadius={10}
          height={46}
          left={56 + 32}
          pb={4}
          pl={4}
          placeholder="Enter channel name"
          position="absolute"
          pt={4}
          right={5}
          top={3}
          value={name}
          onChangeText={setName}
        />
      </Row>
      <Row px={5}>
        <CustomSetNewPhoto onChange={handlePhotoChange} />
      </Row>
      <Divider border=".5px solid #e8e8e8" m={5} />
      <Row>
        <TextControl
          autoCapitalize="none"
          autoCorrect={false}
          border="1px solid #e6e6e6"
          borderRadius={10}
          height={46}
          left={16}
          pb={4}
          pl={4}
          placeholder="Description (optional)"
          position="absolute"
          pt={4}
          right={5}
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
