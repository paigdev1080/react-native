import React, { ElementRef, useCallback, useRef } from 'react'
import { useMutation } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import find from 'lodash/find'

import createRequestMutation from 'graphql/mutations/createRequest.graphql'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'
import { showError, showSuccess } from 'services/toast'

import Utils from 'utils'

import {
  ContactsWalletsScreen,
  TransactionSetupScreen,
  WalletAddScreen,
  WalletsScreen,
} from 'screens'

import { GenericHeader } from 'components/headers'

const Stack = createStackNavigator()

// TODO: localize
function RequestCoinsNavigator() {
  const transactionSetupScreenRef = useRef<ElementRef<typeof TransactionSetupScreen>>(null)
  const navigation = useNavigation()
  const [createRequest] = useMutation(createRequestMutation)

  const navigateToRoot = useCallback(() => {
    navigation.navigate(Routes.RequestCoinsRoot)
  }, [navigation])

  const handleTransactionSetupWalletAdd = useCallback(() => {
    navigation.navigate(Routes.RequestCoinsWalletAdd)
  }, [navigation])

  const handleTransactionSetupWalletSelect = useCallback(() => {
    navigation.navigate(Routes.RequestCoinsWallets)
  }, [navigation])

  const handleTransactionSetupContactSelect = useCallback(
    (coin) => {
      navigation.navigate(Routes.RequestCoinsContacts, { coin })
    },
    [navigation],
  )

  const handleTransactionSetupFinish = useCallback(
    async ({ amount, contact, wallet, channelId }) => {
      try {
        transactionSetupScreenRef.current?.setLoading(true)
        await createRequest({
          variables: {
            toUserId: contact.user.id,
            coin: wallet.coin,
            amount,
            toAddress: find(
              contact.user.wallets,
              (contactWallet) => contactWallet.coin === wallet.coin,
            )?.address,
            fromAddress: wallet.address,
            channelId,
          },
        })

        showSuccess({ title: 'Success', message: 'Request has been sent' })
        navigation.goBack()
      } catch (error: any) {
        transactionSetupScreenRef.current?.setLoading(false)
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [createRequest, navigation],
  )

  const handleWalletsWalletSelect = useCallback(
    (wallet) => {
      transactionSetupScreenRef.current?.setWallet(wallet)
      navigation.navigate(Routes.RequestCoinsRoot)
    },
    [navigation],
  )

  const handleContactsWalletsContactSelect = useCallback(
    (contact) => {
      transactionSetupScreenRef.current?.setContact(contact)
      navigation.navigate(Routes.RequestCoinsRoot)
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
        name={Routes.RequestCoinsRoot}
        options={{
          title: t('screen.transactionSetup.title.request'),
        }}
      >
        {(props) => (
          <SafeAreaView bottom>
            <TransactionSetupScreen
              {...props}
              actionButtonTitle="REQUEST"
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
        name={Routes.RequestCoinsWallets}
        options={{
          header: (props) => <GenericHeader {...props} onBack={navigateToRoot} />,
          title: 'Choose an Asset',
        }}
      >
        {(props) => <WalletsScreen {...props} onWalletSelect={handleWalletsWalletSelect} />}
      </Stack.Screen>

      <Stack.Screen
        name={Routes.RequestCoinsContacts}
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
        name={Routes.RequestCoinsWalletAdd}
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

export default RequestCoinsNavigator
