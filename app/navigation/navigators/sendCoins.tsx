import React, { ElementRef, useCallback, useRef, useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import { useWalletConnect } from '@walletconnect/react-native-dapp'

import toNumber from 'lodash/toNumber'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'
import { useUserInfo } from 'services/store/userInfo'
import { showError } from 'services/toast'
import WalletDeepLinking from 'services/wallet/deepLinking'

import Utils from 'utils'

import {
  ContactsWalletsScreen,
  PINScreen,
  TransactionScreen,
  TransactionSetupScreen,
  WalletAddScreen,
  WalletsScreen,
} from 'screens'

import { GenericHeader } from 'components/headers'

const Stack = createStackNavigator()

// TODO: localize
function SendCoinsNavigator() {
  const transactionSetupScreenRef = useRef<ElementRef<typeof TransactionSetupScreen>>(null)
  const pinScreenRef = useRef<ElementRef<typeof PINScreen>>(null)
  const [transactionParams, setTransactionParams] = useState<any>(undefined)

  const navigation = useNavigation()
  const connector = useWalletConnect()
  const { checkPIN } = useUserInfo()

  const navigateToRoot = useCallback(() => {
    navigation.navigate(Routes.SendCoinsRoot)
  }, [navigation])

  const handleTransactionSetupWalletAdd = useCallback(() => {
    navigation.navigate(Routes.SendCoinsWalletAdd)
  }, [navigation])

  const handleTransactionSetupWalletSelect = useCallback(() => {
    navigation.navigate(Routes.SendCoinsWallets)
  }, [navigation])

  const handleTransactionSetupContactSelect = useCallback(
    (coin) => {
      navigation.navigate(Routes.SendCoinsContacts, { coin })
    },
    [navigation],
  )

  const handleTransactionSetupFinish = useCallback(
    (params) => {
      setTransactionParams(params)
      navigation.navigate(Routes.SendCoinsConfirmPIN)
    },
    [navigation],
  )

  const handleConfirmPINFinish = useCallback(
    async (pin) => {
      if (!connector.connected) {
        console.log('not connected to WC')
        return
      }

      try {
        pinScreenRef.current?.setLoading(true)

        const correct = await checkPIN(pin)
        if (!correct) {
          pinScreenRef.current?.reset()
          pinScreenRef.current?.setLoading(false)
          showError({ title: 'Oops', message: 'Incorrect PIN' })
          return
        }

        const { amount, contact, wallet } = transactionParams
        const address = Utils.User.getWallet(contact.user, wallet.coin)?.address
        const transaction = await connector.sendTransaction({
          from: '0x10753266D93D7f712253407F744763Bb0F13E6fa',
          to: '0xa80240eb5d7e05d3f250cf000eec0891d00b51cc',
          // value: 0,
          data: '0x4641257d',
        })
        console.log({ transaction })
        // await WalletDeepLinking.sendPayment(wallet.coin, address ?? '', toNumber(amount))

        pinScreenRef.current?.reset()
        pinScreenRef.current?.setLoading(false)
        navigation.goBack()
      } catch (error) {
        pinScreenRef.current?.setLoading(false)
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [checkPIN, connector, navigation, transactionParams],
  )

  const handleWalletsWalletSelect = useCallback(
    (wallet) => {
      transactionSetupScreenRef.current?.setWallet(wallet)
      navigation.navigate(Routes.SendCoinsRoot)
    },
    [navigation],
  )

  const handleContactsWalletsContactSelect = useCallback(
    (contact) => {
      transactionSetupScreenRef.current?.setContact(contact)
      navigation.navigate(Routes.SendCoinsRoot)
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
      <Stack.Screen
        name={Routes.SendCoinsRoot}
        options={{
          title: t('screen.transactionSetup.title.send'),
        }}
      >
        {(props) => (
          <SafeAreaView bottom>
            <TransactionSetupScreen
              {...props}
              actionButtonTitle="SEND"
              ref={transactionSetupScreenRef}
              onContactSelect={handleTransactionSetupContactSelect}
              onFinish={handleTransactionSetupFinish}
              onWalletAdd={handleTransactionSetupWalletAdd}
              onWalletSelect={handleTransactionSetupWalletSelect}
            />
          </SafeAreaView>
        )}
      </Stack.Screen>

      <Stack.Screen
        name={Routes.SendCoinsWallets}
        options={{
          header: (props) => <GenericHeader {...props} onBack={navigateToRoot} />,
          title: 'Choose an Asset',
        }}
      >
        {(props) => <WalletsScreen {...props} onWalletSelect={handleWalletsWalletSelect} />}
      </Stack.Screen>

      <Stack.Screen
        name={Routes.SendCoinsContacts}
        options={{
          header: (props) => <GenericHeader {...props} onBack={navigateToRoot} />,
          title: 'Choose a Contact',
        }}
      >
        {(props) => (
          <SafeAreaView bottom>
            <ContactsWalletsScreen
              {...props}
              onContactSelect={handleContactsWalletsContactSelect}
            />
          </SafeAreaView>
        )}
      </Stack.Screen>

      <Stack.Screen
        name={Routes.SendCoinsConfirmPIN}
        options={{
          header: (props) => <GenericHeader {...props} onBack={navigateToRoot} />,
          title: 'Confirm PIN',
        }}
      >
        {(props) => (
          <SafeAreaView bottom>
            <PINScreen {...props} ref={pinScreenRef} onFinish={handleConfirmPINFinish} />
          </SafeAreaView>
        )}
      </Stack.Screen>

      <Stack.Screen
        name={Routes.SendCoinsTransaction}
        options={{
          header: (props) => <GenericHeader {...props} onBack={navigation.goBack} />,
          title: t('screen.transaction.title'),
        }}
      >
        {(props) => (
          <SafeAreaView backgroundColor="backgroundSecondary" bottom>
            <TransactionScreen {...props} onBack={navigation.goBack} />
          </SafeAreaView>
        )}
      </Stack.Screen>

      <Stack.Screen
        name={Routes.SendCoinsWalletAdd}
        options={{
          header: (props) => <GenericHeader {...props} onBack={navigateToRoot} />,
          title: t('screen.walletAdd.title'),
        }}
      >
        {(props) => (
          <SafeAreaView bottom>
            <WalletAddScreen {...props} onFinish={navigateToRoot} />
          </SafeAreaView>
        )}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default SendCoinsNavigator
