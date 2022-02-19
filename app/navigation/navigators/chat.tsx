import React, { useCallback } from 'react'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'
import { ChatChannelKind } from 'constants/values'

import t from 'services/i18n'

import { ChatScreen } from 'screens'

import { TitledHeader } from 'components/new/headers'

const Stack = createStackNavigator()

function ChatNavigator() {
  const navigation = useNavigation()

  const renderTitledHeader = useCallback((props) => <TitledHeader {...props} />, [])

  const handleCreateConversation = useCallback(() => {
    navigation.navigate(Routes.CreateConversation)
  }, [navigation])

  const handleChatSearchChannel = useCallback(() => {
    navigation.navigate(Routes.ChannelNavigator, {
      screen: Routes.ChannelSearch,
    })
  }, [navigation])

  const handleOpenConversation = useCallback(
    (channel: Api.ChatChannel) => {
      if (channel.kind === ChatChannelKind.Broadcast) {
        navigation.navigate(Routes.ChannelNavigator, {
          screen: Routes.Channel,
          params: { channelId: channel.id },
        })
      } else {
        navigation.navigate(Routes.ConversationNavigator, {
          screen: Routes.Conversation,
          params: { channelId: channel?.id },
        })
      }
    },
    [navigation],
  )

  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: renderTitledHeader,
      }}
    >
      <Stack.Screen
        name={Routes.Chat}
        options={{
          title: t('screen.chat.title'),
        }}
      >
        {(props) => (
          <ChatScreen
            {...props}
            onCreateConversation={handleCreateConversation}
            onOpenConversation={handleOpenConversation}
            onSearchChannel={handleChatSearchChannel}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default ChatNavigator
