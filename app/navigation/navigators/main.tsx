import React, { useCallback } from 'react'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import { LogoutCoordinator } from 'coordinators'

import { CreateConversationScreen } from 'screens'

import { RichTextHeader } from 'components/headers'

import ConversationNavigator from './conversation'
import SendCoinsNavigator from './sendCoins'
import TabsNavigator from './tabs'

const Stack = createStackNavigator()

function MainNavigator() {
  const navigation = useNavigation<any>()

  const handleOpenConversation = useCallback(
    (channel?: Api.ChatChannel) => {
      navigation.replace(Routes.ConversationNavigator, {
        screen: Routes.Conversation,
        params: { channelId: channel?.id },
      })
    },
    [navigation],
  )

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
