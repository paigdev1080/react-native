import React, { useCallback } from 'react'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import { useSafeAreaInsets } from 'services/safeArea'

import { WalletInfoScreen, WalletScreen } from 'screens'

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

  const handleWalletWalletSelect = useCallback(
    (wallet) => {
      navigation.navigate(Routes.WalletInfo, { walletId: wallet.id })
    },
    [navigation],
  )

  const handleWalletWalletAdd = useCallback(() => {
    navigation.navigate(Routes.WalletAdd)
  }, [navigation])

  const handleWalletInfoTransactionSelect = useCallback(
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
        header: () => null,
      }}
    >
      <Stack.Screen name={Routes.Wallet}>
        {(props) => (
          <WalletScreen
            {...props}
            mt={insets.top}
            onRequest={handleWalletRequest}
            onRequestAccept={handleWalletRequestAccept}
            onSend={handleWalletSend}
            onTransactionSelect={handleWalletTransactionSelect}
            onWalletAdd={handleWalletWalletAdd}
            onWalletSelect={handleWalletWalletSelect}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name={Routes.WalletInfo}>
        {(props) => (
          <WalletInfoScreen
            {...props}
            mt={insets.top}
            onBack={() => {
              navigation.navigate(Routes.Wallet)
            }}
            onTransactionSelect={handleWalletInfoTransactionSelect}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default WalletNavigator
