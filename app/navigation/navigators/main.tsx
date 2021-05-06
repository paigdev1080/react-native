import React, { useCallback } from 'react'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import { useApp } from 'services/app'

import { useOneSignal } from 'hooks'

import { LogoutCoordinator } from 'coordinators'

import { CreateConversationScreen, UserProfileScreen } from 'screens'

import { RichTextHeader, UserProfileHeader } from 'components/headers'

import ConversationNavigator from './conversation'
import RequestCoinsNavigator from './requestCoins'
import SendCoinsNavigator from './sendCoins'
import TabsNavigator from './tabs'
import TransactionDetailNavigator from './transactionDetail'

const Stack = createStackNavigator()

type PushData = {
  id: string
  kind: string
  type: 'chat'
}

function MainNavigator() {
  const { viewer } = useApp()
  const navigation = useNavigation<any>()

  useOneSignal({
    userId: viewer?.id,

    onNotification: (notification) => {
      const data = notification.additionalData as PushData | undefined

      if (!data || !viewer) return

      switch (data.type) {
        case 'chat':
          navigation.navigate(Routes.ConversationNavigator, {
            screen: Routes.Conversation,
            params: { channelId: data.id },
          })
          break
        default:
          break
      }
    },
  })

  const handleOpenConversation = useCallback(
    (channel?: Api.ChatChannel) => {
      navigation.replace(Routes.ConversationNavigator, {
        screen: Routes.Conversation,
        params: { channelId: channel?.id },
      })
    },
    [navigation],
  )

  const handleUserProfileDeleteChannel = useCallback(() => {
    navigation.navigate(Routes.ChatNavigator, {
      screen: Routes.Chat,
    })
  }, [navigation])

  return (
    <>
      <Stack.Navigator
        headerMode="screen"
        screenOptions={{
          header: () => null,
        }}
      >
        <Stack.Screen component={TabsNavigator} name={Routes.TabsNavigator} />
        <Stack.Screen component={ConversationNavigator} name={Routes.ConversationNavigator} />
        <Stack.Screen component={SendCoinsNavigator} name={Routes.SendCoinsNavigator} />
        <Stack.Screen component={RequestCoinsNavigator} name={Routes.RequestCoinsNavigator} />

        <Stack.Screen
          name={Routes.UserProfile}
          options={{
            header: (props) => <UserProfileHeader {...props} />,
          }}
        >
          {(props) => (
            <UserProfileScreen {...props} onDeleteChannel={handleUserProfileDeleteChannel} />
          )}
        </Stack.Screen>

        <Stack.Screen
          component={TransactionDetailNavigator}
          name={Routes.TransactionDetailNavigator}
        />
        <Stack.Screen
          name={Routes.CreateConversation}
          options={{
            header: (props) => <RichTextHeader {...props} />,
          }}
        >
          {(props) => (
            <CreateConversationScreen {...props} onOpenConversation={handleOpenConversation} />
          )}
        </Stack.Screen>
      </Stack.Navigator>

      <LogoutCoordinator />
    </>
  )
}

export default MainNavigator
