import React, { useCallback } from 'react'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'
import { useSafeAreaInsets } from 'services/safeArea'

import { WalletScreen } from 'screens'

import { TitledHeader } from 'components/headers'

const Stack = createStackNavigator()

function WalletNavigator() {
  const navigation = useNavigation()
  const insets = useSafeAreaInsets()

  const handleWalletSend = useCallback(() => {
    navigation.navigate(Routes.SendCoinsNavigator)
  }, [navigation])

  const handleWalletRequest = useCallback(() => {
    navigation.navigate(Routes.RequestCoinsNavigator)
  }, [navigation])

  const handleWalletRequestAccept = useCallback(
    (request) => {
      navigation.navigate(Routes.SendCoinsNavigator, {
        screen: Routes.SendCoinsRoot,
        params: { requestId: request.id },
      })
    },
    [navigation],
  )

  const handleWalletTransactionSelect = useCallback(
    (transaction) => {
      navigation.navigate(Routes.TransactionDetailNavigator, {
        screen: Routes.TransactionDetailRoot,
        params: { transactionId: transaction.id },
      })
    },
    [navigation],
  )

  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: (props) => <TitledHeader {...props} colorless />,
      }}
    >
      <Stack.Screen
        name={Routes.Wallet}
        options={{
          header: () => null,
          title: t('screen.wallet.title'),
        }}
      >
        {(props) => (
          <WalletScreen
            {...props}
            mt={insets.top}
            onRequest={handleWalletRequest}
            onRequestAccept={handleWalletRequestAccept}
            onSend={handleWalletSend}
            onTransactionSelect={handleWalletTransactionSelect}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default WalletNavigator
