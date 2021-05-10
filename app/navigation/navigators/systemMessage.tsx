import React, { useCallback } from 'react'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator, StackNavigationProp } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import { SafeAreaView } from 'services/safeArea'

import { SystemMessageScreen } from 'screens'

import { GenericHeader } from 'components/headers'

const Stack = createStackNavigator()

function SystemMessageNavigator() {
  const navigation = useNavigation<StackNavigationProp<any>>()

  const handleSystemMessageRequestAccept = useCallback(
    (requestId) => {
      navigation.replace(Routes.SendCoinsNavigator, {
        screen: Routes.SendCoinsRoot,
        params: { requestId },
      })
    },
    [navigation],
  )

  const handleSystemMessageRequestDetail = useCallback(
    (requestId) => {
      navigation.replace(Routes.RequestDetailNavigator, {
        screen: Routes.RequestDetailRoot,
        params: { requestId },
      })
    },
    [navigation],
  )

  const handleSystemMessageTransactionDetail = useCallback(
    (transactionId) => {
      navigation.replace(Routes.TransactionDetailNavigator, {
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
        header: (props) => <GenericHeader {...props} onBack={navigation.goBack} />,
      }}
    >
      <Stack.Screen name={Routes.SystemMessageRoot}>
        {(props) => (
          <SafeAreaView bottom>
            <SystemMessageScreen
              {...props}
              onRequestAccept={handleSystemMessageRequestAccept}
              onRequestDetail={handleSystemMessageRequestDetail}
              onTransactionDetail={handleSystemMessageTransactionDetail}
            />
          </SafeAreaView>
        )}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default SystemMessageNavigator
