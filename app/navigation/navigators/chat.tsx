import React, { useCallback } from 'react'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'

import { ChatScreen } from 'screens'

import { TitledHeader } from 'components/headers'

const Stack = createStackNavigator()

function ChatNavigator() {
  const navigation = useNavigation()

  const handleConversationCreate = useCallback(() => {
    navigation.navigate(Routes.CreateConversation, {
      screen: Routes.Conversation,
      params: { channelId: channel?.id },
    })
  }, [navigation])

  const handleConversationSelect = useCallback(
    (channel) => {
      navigation.navigate(Routes.ConversationNavigator, {
        screen: Routes.Conversation,
        params: { channelId: channel?.id },
      })
    },
    [navigation],
  )

  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: (props) => <TitledHeader {...props} />,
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
            onConversationCreate={handleConversationCreate}
            onConversationSelect={handleConversationSelect}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default ChatNavigator
