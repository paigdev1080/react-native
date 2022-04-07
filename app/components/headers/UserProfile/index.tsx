import React, { useCallback, useState } from 'react'
import { TouchableOpacity } from 'react-native'
import { useMutation, useQuery } from '@apollo/client'
import { StackActions } from '@react-navigation/native'
import { StackHeaderProps } from '@react-navigation/stack'
import { useDebouncedCallback } from 'use-debounce'

import createChannelMutation from 'graphql/mutations/chat/createChannel.graphql'
import directChannelQuery from 'graphql/queries/chat/directChannel.graphql'
import userQuery from 'graphql/queries/user.graphql'

import { Routes } from 'constants/navigation'
import { ChatChannelKind } from 'constants/values'

import t from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'
import { showError } from 'services/toast'

import Utils from 'utils'

import { CommunicationPanel, ImageModal, UserImage } from 'components/blocks'
import { Column, Text } from 'components/ui'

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
        userId?: string
      }
    }
  }
}

function UserProfileHeader({ scene, previous, navigation }: Props) {
  const [imageModalVisible, setImageModalVisible] = useState(false)

  const userId = scene?.route?.params?.userId
  const channelId = scene?.route?.params?.channelId

  const { data: uData } = useQuery(userQuery, {
    variables: { id: userId },
  })

  const [createChannel] = useMutation(createChannelMutation, {
    refetchQueries: [{ query: directChannelQuery, variables: { userId } }],
    onCompleted: (data) => {
      openConversation(data.createChannel.id)
    },
  })

  const debouncedGoBack = useDebouncedCallback(() => {
    if (navigation.isFocused() && navigation.canGoBack()) {
      navigation.dispatch({ ...StackActions.pop(), source: scene.route.key })
    }
  }, 50)

  const renderBackButton = () => {
    if (previous) {
      return (
        <ActionButton mr={4} onPress={debouncedGoBack}>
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

  const handleChat = useCallback(async () => {
    if (channelId) {
      openConversation(channelId)
    } else {
      try {
        await createChannel({
          variables: {
            kind: ChatChannelKind.Direct,
            name: null,
            participants: [{ userId }],
          },
        })
      } catch (error: any) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    }
  }, [userId, channelId, createChannel, openConversation])

  const renderContent = () => {
    if (!uData) return null

    const nickname = Utils.User.getNickname(uData.user)
    const { user } = uData

    return (
      <Column stretch>
        <Column mt={6} alignCenter stretch>
          <TouchableOpacity
            activeOpacity={0.7}
            disabled={!user.profile?.avatar?.medium?.url}
            onPress={() => {
              setImageModalVisible(true)
            }}
          >
            <UserImage
              image={user.profile?.avatar?.medium?.url}
              label={nickname}
              labelColorString={user.id}
              size={50}
            />
          </TouchableOpacity>

          <Text color="textContrast" fontSize={2} mt={4} numberOfLines={1} px={6} semiBold>
            {nickname}
          </Text>

          {!!user?.profile?.statusMessage && (
            <Text color="textContrast" mt={2} numberOfLines={1}>
              {user.profile.statusMessage}
            </Text>
          )}

          <Text color="textContrast" mt={2} numberOfLines={1} px={6}>
            {user.login}
          </Text>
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
        <Column height={200}>{renderContent()}</Column>
      </SafeAreaView>

      <ImageModal
        url={uData?.user?.profile?.avatar?.url}
        visible={imageModalVisible}
        onHide={() => {
          setImageModalVisible(false)
        }}
      />
    </Container>
  )
}

export default UserProfileHeader
