import React, { useCallback } from 'react'
import { useQuery } from '@apollo/client'
import { StackActions } from '@react-navigation/native'
import { StackHeaderProps } from '@react-navigation/stack'
import { useDebouncedCallback } from 'use-debounce/lib'

import chatChannelQuery from 'graphql/queries/chat/channel.graphql'

import { Routes } from 'constants/navigation'

import { useApp } from 'services/app'
import { SafeAreaView } from 'services/safeArea'

import Utils from 'utils'

import { CommunicationPanel, UserImage } from 'components/blocks'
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

function UserGroupProfileHeader({ scene, previous, navigation }: Props) {
  const { viewer } = useApp()
  const channelId = scene?.route?.params?.channelId

  const { data } = useQuery(chatChannelQuery, {
    variables: { id: channelId },
    skip: !channelId,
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

  const handleChat = useCallback(async () => {
    if (channelId) {
      openConversation(channelId)
    }
  }, [channelId, openConversation])

  const renderContent = () => {
    if (!data.channel || !viewer) return null

    const name = Utils.Chat.getConversationName(data.channel, viewer)

    return (
      <Column stretch>
        <Column mt={6} alignCenter stretch>
          <UserImage
            image={data.channel.avatar?.medium?.url}
            label={name}
            labelColorString={data.channel.id}
            size={50}
          />

          <Row mt={4} px={6} alignCenter>
            <Text color="textContrast" fontSize={2} numberOfLines={1} bold>
              {name}
            </Text>
          </Row>

          {/* {hasStatus && (
            <Text color="textContrast" mt={2} numberOfLines={1}>
              {user.profile.statusMessage}
            </Text>
          )} */}
        </Column>

        <TopContainer ml={6}>{renderBackButton()}</TopContainer>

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
