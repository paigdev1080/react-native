import React, { useCallback, useState } from 'react'
import { useMutation, useQuery } from '@apollo/client'
import { StackActions } from '@react-navigation/native'
import { StackHeaderProps } from '@react-navigation/stack'
import { useDebouncedCallback } from 'use-debounce/lib'

import updateChannelMutation from 'graphql/mutations/chat/updateChannel.graphql'
import chatChannelQuery from 'graphql/queries/chat/channel.graphql'

import { Routes } from 'constants/navigation'

import { useApp } from 'services/app'
import t, { useScopedI18n } from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'
import Shared from 'services/shared'
import { showError, showSuccess } from 'services/toast'

import Utils from 'utils'

import { CommunicationPanel, PhotoPicker, UserImage } from 'components/blocks'
import { Column, Row, Text } from 'components/ui'

import {
  ActionButton,
  ChevronIcon,
  Container,
  PanelContainer,
  StatusBar,
  TopContainer,
} from './styles'

type Props = StackHeaderProps & {
  scene: {
    route?: {
      params?: {
        channelId?: string
      }
    }
  }
}

type Photo = {
  file: App.File | null
  fileUri: App.File['uri'] | null
}

function UserGroupProfileHeader({ scene, previous, navigation }: Props) {
  const [photo, setPhoto] = useState<Photo>({ file: null, fileUri: null })
  const { viewer } = useApp()
  const channelId = scene?.route?.params?.channelId

  const s = useScopedI18n('header.userGroupProfile')

  const { data: cData } = useQuery(chatChannelQuery, {
    variables: { id: channelId },
    fetchPolicy: 'cache-and-network',
    skip: !channelId,
  })

  const isViewerAdmin = Utils.Chat.isUserAdmin(cData?.channel, viewer)

  const [updateChannel] = useMutation(updateChannelMutation, {
    // onCompleted: (data) => {
    //   openConversation(data.updateChannel.id)
    // },
  })

  const debouncedGoBack = useDebouncedCallback(() => {
    if (navigation.isFocused() && navigation.canGoBack()) {
      navigation.dispatch({ ...StackActions.pop(), source: scene.route.key })
    }
  }, 50)

  const renderBackButton = () => {
    if (previous) {
      return (
        <ActionButton mr={4} onPress={debouncedGoBack.callback}>
          <ChevronIcon />
        </ActionButton>
      )
    }

    return null
  }

  const openConversation = useCallback(
    (id: string) => {
      navigation.navigate(Routes.ConversationNavigator, {
        screen: Routes.Conversation,
        params: { channelId: id },
      })
    },
    [navigation],
  )

  const updatePhoto = useCallback(
    async (file?: Photo['file']) => {
      const variables = { channelId, avatarUrl: null }

      if (file) {
        const response = await Shared.getApi().uploader.uploadProfilePhoto(file)

        if (response.ok) {
          variables.avatarUrl = response.url
        } else {
          showError({
            title: t('common.toastMessage.error.title'),
            message: response.message,
          })
        }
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

  const handleChat = useCallback(async () => {
    if (channelId) {
      openConversation(channelId)
    }
  }, [channelId, openConversation])

  const handlePhotoChange = useCallback(
    (file: Photo['file'], fileUri?: Photo['fileUri']) => {
      setPhoto({ file, fileUri: fileUri || null })
      updatePhoto(file)
    },
    [updatePhoto],
  )

  const renderContent = () => {
    if (!cData?.channel || !viewer) return null

    const name = Utils.Chat.getConversationName(cData.channel, viewer)

    return (
      <Column stretch>
        <Column mt={6} alignCenter stretch>
          {isViewerAdmin ? (
            <PhotoPicker
              photo={cData?.channel?.avatar?.medium?.url}
              previewPhoto={photo.fileUri}
              size={50}
              onChange={handlePhotoChange}
            />
          ) : (
            <UserImage
              image={cData?.channel?.avatar?.medium?.url}
              label={name}
              labelColorString={channelId}
              size={50}
            />
          )}

          <Row mt={4} px={6} alignCenter>
            <Text color="textContrast" fontSize={2} numberOfLines={1} bold>
              {name}
            </Text>
          </Row>
        </Column>

        <TopContainer ml={5}>{renderBackButton()}</TopContainer>

        <PanelContainer px={6}>
          <CommunicationPanel onChat={handleChat} />
        </PanelContainer>
      </Column>
    )
  }

  return (
    <Container>
      <StatusBar />

      <SafeAreaView top>
        <Column height={180}>{renderContent()}</Column>
      </SafeAreaView>
    </Container>
  )
}

export default UserGroupProfileHeader
