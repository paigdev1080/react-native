import React, { useCallback } from 'react'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'

import { ConversationScreen } from 'screens'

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

  const handleConversationRequestAccept = useCallback(
    (requestId) => {
      navigation.navigate(Routes.SendCoinsNavigator, {
        screen: Routes.SendCoinsRoot,
        params: { requestId },
      })
    },
    [navigation],
  )

  const handleConversationTransactionDetail = useCallback(
    (transactionId) => {
      navigation.navigate(Routes.TransactionDetailNavigator, {
        screen: Routes.TransactionDetailRoot,
        params: { transactionId },
      })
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
            onRequestAccept={handleConversationRequestAccept}
            onRequestCoins={handleConversationRequestCoins}
            onSendCoins={handleConversationSendCoins}
            onTransactionDetail={handleConversationTransactionDetail}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default ConversationNavigator
