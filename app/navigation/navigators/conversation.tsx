import React, { useCallback } from 'react'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'

import { ConversationScreen, GifsSearchScreen } from 'screens'

import { ConversationHeader } from 'components/headers'

const Stack = createStackNavigator()

function ConversationNavigator() {
  const navigation = useNavigation()

  const handleConversationRequestCoins = useCallback(
    (channelId) => {
      navigation.navigate(Routes.RequestCoinsNavigator, {
        screen: Routes.RequestCoinsRoot,
        params: { channelId },
      })
    },
    [navigation],
  )

  const handleConversationSendCoins = useCallback(
    (channelId) => {
      navigation.navigate(Routes.SendCoinsNavigator, {
        screen: Routes.SendCoinsRoot,
        params: { channelId },
      })
    },
    [navigation],
  )

  const handleConversationSystemMessageAction = useCallback(
    (message) => {
      // NOTE: no chat message by id query at the moment. so passing the object instead of id
      navigation.navigate(Routes.SystemMessageNavigator, {
        screen: Routes.SystemMessageRoot,
        params: { message },
      })
      // --
    },
    [navigation],
  )

  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: (props) => <ConversationHeader {...props} />,
      }}
    >
      <Stack.Screen
        name={Routes.Conversation}
        options={{
          title: t('screen.conversation.title'),
        }}
      >
        {(props) => (
          <ConversationScreen
            {...props}
            onRequestCoins={handleConversationRequestCoins}
            onSendCoins={handleConversationSendCoins}
            onSystemMessageAction={handleConversationSystemMessageAction}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name={Routes.GifsSearch}>
        {(props) => <GifsSearchScreen {...props} />}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default ConversationNavigator
