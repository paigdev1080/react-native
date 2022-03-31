import React, { useCallback, useEffect, useState } from 'react'
import { Alert, TouchableOpacity } from 'react-native'
import { useMutation, useQuery } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'

import CheckmarkIcon from 'assets/images/checkmark.svg'

import deleteChannelMutation from 'graphql/mutations/chat/deleteChannel.graphql'
import updateChannelMutation from 'graphql/mutations/chat/updateChannel.graphql'
import chatChannelQuery from 'graphql/queries/chat/channel.graphql'
import ChatChannelUpdater from 'graphql/updaters/chatChannel'

import { CHANNEL_NAME_MIN_LENGTH, ChatChannelVisibility } from 'constants/values'

import { UploadPhotoType } from 'services/api/handlers/uploader'
import t, { useScopedI18n } from 'services/i18n'
import Shared from 'services/shared'
import { showError, showSuccess } from 'services/toast'

import Utils from 'utils'

import { SeparationLine, TextInput } from 'components/blocks'
import CustomPhotoPicker from 'components/blocks/CustomPhotoPicker'
import CustomSetNewPhoto from 'components/blocks/CustomSetNewPhoto'
import { LoaderModal } from 'components/blocks/modals'
import { Column, HeaderButton, RadioButton, Row, Text } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onChannelDelete?: () => void
}

// TODO: localize
function EditChannelInfoScreen({ route, onChannelDelete }: Props) {
  const [loading, setLoading] = useState(false)
  const [name, setName] = useState<string | undefined>(undefined)
  const [visibility, setVisibility] = useState<ChatChannelVisibility | undefined>(undefined)
  const [description, setDescription] = useState<string | undefined>(undefined)
  const [fileURI, setFileURI] = useState<string | null | undefined>(undefined)

  const navigation = useNavigation()
  const s = useScopedI18n('header.userGroupProfile')
  const sc = useScopedI18n('screen.createConversation')

  const channelId = route.params?.channelId

  const { data: channelData } = useQuery(chatChannelQuery, {
    variables: { channelId },
    skip: !channelId,
  })

  const [updateChannel] = useMutation(updateChannelMutation)
  const [deleteChannel] = useMutation(deleteChannelMutation)

  const handleUpdate = useCallback(
    async (file: App.File | null) => {
      if (!channelId) return

      const variables: {
        channelId: string
        avatarUrl?: string | null
      } = { channelId }

      if (file && channelId) {
        try {
          setLoading(true)
          const response = await Shared.getApi().uploader.uploadPhoto({
            image: file,
            type: UploadPhotoType.ProfilePhoto,
          })

          if (response.ok) {
            variables.avatarUrl = response.url
          } else {
            showError({
              title: t('common.toastMessage.error.title'),
              message: response.message,
            })
          }
        } catch (error: any) {
          showError({
            title: t('common.toastMessage.error.title'),
            message: Utils.Error.formatMessage(error.message),
          })
        } finally {
          setLoading(false)
        }
      } else if (file === null) {
        setFileURI(null)
        variables.avatarUrl = null
      }

      try {
        await updateChannel({ variables })
        showSuccess({
          title: s('toastMessage.channelChanged.title'),
          message: s('toastMessage.channelChanged.message'),
        })
      } catch (error: any) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [channelId, s, updateChannel],
  )

  const handlePhotoChange = useCallback(
    async (file: App.File | null, uri?: string | null) => {
      setFileURI(uri)
      await handleUpdate(file)
    },
    [handleUpdate],
  )

  const handleDeleteChannel = useCallback(async () => {
    if (!channelId) return

    try {
      Alert.alert('Delete channel?', 'This action is irreversible', [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteChannel({
              variables: { id: channelId },
              update: ChatChannelUpdater.evict(channelId),
            })
            onChannelDelete?.()
          },
        },
      ])
    } catch (error: any) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [channelId, deleteChannel, onChannelDelete])

  useEffect(() => {
    if (!channelData) return

    setName(channelData.channel?.name)
    setDescription(channelData.channel?.description)
    setVisibility(channelData.channel?.visibility)
  }, [channelData])

  useEffect(() => {
    navigation.setOptions({
      renderAccessory: () => {
        if (!channelId) return null

        return (
          <HeaderButton
            pr={5}
            width={40}
            onPress={async () => {
              if (!name || name.length < CHANNEL_NAME_MIN_LENGTH) {
                // TODO: temp solution, cause we don't have properly setup form here
                showError({
                  title: t('common.toastMessage.error.title'),
                  message: `Channel name should contain at least ${CHANNEL_NAME_MIN_LENGTH} characters`,
                })
                return
              }

              try {
                await updateChannel({
                  variables: { channelId, name, description, visibility },
                })

                // TODO: use proper translation keys
                showSuccess({
                  title: t('header.userGroupProfile.toastMessage.channelChanged.title'),
                  message: t('header.userGroupProfile.toastMessage.channelChanged.message'),
                })
              } catch (error: any) {
                showError({
                  title: t('common.toastMessage.error.title'),
                  message: Utils.Error.formatMessage(error.message),
                })
              }
            }}
          >
            <CheckmarkIcon fill="text" height={14} width={18} />
          </HeaderButton>
        )
      },
    })
  }, [channelId, description, name, visibility, navigation, updateChannel])

  return (
    <Column stretch>
      <Row mb={5} mt={5} px={5} alignCenter>
        <CustomPhotoPicker
          photo={channelData?.channel?.avatar?.medium?.url}
          previewPhoto={fileURI}
          size={56}
          onChange={handlePhotoChange}
        />
        <TextInput
          ml={5}
          placeholder={sc('form.label.channelName')}
          value={name}
          onChangeText={setName}
        />
      </Row>
      <Row px={5}>
        <CustomSetNewPhoto onChange={handlePhotoChange} />
      </Row>
      <SeparationLine m={5} />
      <Row>
        <TextInput
          mx={5}
          placeholder={sc('form.label.description')}
          value={description}
          onChangeText={setDescription}
        />
      </Row>
      <SeparationLine m={5} />
      <Column px={5}>
        <Text medium>Channel Type</Text>
        <RadioButton
          mt={1}
          selected={visibility === ChatChannelVisibility.Private}
          title="Private Channel"
          onPress={() => {
            setVisibility(ChatChannelVisibility.Private)
          }}
        />
        <RadioButton
          selected={visibility === ChatChannelVisibility.Public}
          title="Public Channel"
          onPress={() => {
            setVisibility(ChatChannelVisibility.Public)
          }}
        />
      </Column>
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
      <LoaderModal title="Uploading" visible={loading} />
    </Column>
  )
}
export default EditChannelInfoScreen
