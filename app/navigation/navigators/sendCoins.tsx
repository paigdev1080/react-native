import React, { ElementRef, useCallback, useRef, useState } from 'react'
import { Alert } from 'react-native'
import { useMutation } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import toNumber from 'lodash/toNumber'

import acceptRequestMutation from 'graphql/mutations/acceptRequest.graphql'
import createTransactionMutation from 'graphql/mutations/createTransaction.graphql'

import { Routes } from 'constants/navigation'
import { COIN, TW_COIN } from 'constants/wallet'

import t from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'
import { useUserInfo } from 'services/store/userInfo'
import { showError } from 'services/toast'
import WalletService from 'services/wallet'

import Utils from 'utils'

import {
  ContactsWalletsScreen,
  PINScreen,
  TransactionScreen,
  TransactionSetupScreen,
  WalletsScreen,
} from 'screens'

import { GenericHeader } from 'components/headers'

const Stack = createStackNavigator()
const COIN_IDS = {
  [COIN.bitcoin]: TW_COIN.bitcoin,
  [COIN.ethereum]: TW_COIN.ethereum,
  [COIN.tron]: TW_COIN.tron,
}

// TODO: localize
function SendCoinsNavigator() {
  const transactionSetupScreenRef = useRef<ElementRef<typeof TransactionSetupScreen>>(null)
  const pinScreenRef = useRef<ElementRef<typeof PINScreen>>(null)
  const [transactionParams, setTransactionParams] = useState<any>(undefined)

  const navigation = useNavigation()
  const [acceptRequest] = useMutation(acceptRequestMutation)
  const [createTransaction] = useMutation(createTransactionMutation)
  const { checkPIN } = useUserInfo()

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
      try {
        pinScreenRef.current?.setLoading(true)

        const correct = await checkPIN(pin)
        if (!correct) {
          pinScreenRef.current?.reset()
          pinScreenRef.current?.setLoading(false)
          showError({ title: 'Oops', message: 'Incorrect PIN' })
          return
        }

        if (!(await WalletService.installed())) {
          Alert.alert('Info', 'Trust Wallet is not installed')
          pinScreenRef.current?.setLoading(false)
          return
        }

        const { amount, contact, wallet, requestId, channelId } = transactionParams
        const address = Utils.User.getWalletAddress(contact.user, wallet.coin)
        const response = await WalletService.signTransaction(
          {
            toAddress: address,
            amount: toNumber(amount),
            feeLimit: 1,
          },
          COIN_IDS[wallet.coin],
          true,
        )

        if (requestId) {
          const result = await acceptRequest({ variables: { id: requestId, hash: response } })

          pinScreenRef.current?.setLoading(false)
          navigation.navigate(Routes.SendCoinsTransaction, {
            transactionId: result?.data?.acceptRequest?.transactionId,
          })
        } else {
          const result = await createTransaction({
            variables: {
              toUserId: contact.user.id,
              coin: wallet.coin,
              amount,
              hash: response,
              channelId,
            },
          })

          pinScreenRef.current?.setLoading(false)
          navigation.navigate(Routes.SendCoinsTransaction, {
            transactionId: result?.data?.createTransaction?.id,
          })
        }
      } catch (error) {
        pinScreenRef.current?.setLoading(false)
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [acceptRequest, checkPIN, createTransaction, navigation, transactionParams],
  )

  const handleWalletsWalletSelect = useCallback(
    (wallet) => {
      transactionSetupScreenRef.current?.setWallet(wallet)
      // TODO: hotfix for flow update
      navigation.navigate(Routes.SendCoinsTransactionSetup, { walletId: wallet.id })
      // --
    },
    [navigation],
  )

  const handleContactsWalletsContactSelect = useCallback(
    (contact) => {
      transactionSetupScreenRef.current?.setContact(contact)
      navigation.navigate(Routes.SendCoinsTransactionSetup)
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
          header: (props) => <GenericHeader {...props} onBack={navigation.goBack} />,
          title: 'Choose an Asset',
        }}
      >
        {(props) => <WalletsScreen {...props} onWalletSelect={handleWalletsWalletSelect} />}
      </Stack.Screen>

      <Stack.Screen
        name={Routes.SendCoinsTransactionSetup}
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
              onWalletSelect={handleTransactionSetupWalletSelect}
            />
          </SafeAreaView>
        )}
      </Stack.Screen>

      <Stack.Screen
        name={Routes.SendCoinsWallets}
        options={{
          header: (props) => (
            <GenericHeader
              {...props}
              onBack={() => {
                navigation.navigate(Routes.SendCoinsTransactionSetup)
              }}
            />
          ),
          title: 'Choose an Asset',
        }}
      >
        {(props) => <WalletsScreen {...props} onWalletSelect={handleWalletsWalletSelect} />}
      </Stack.Screen>

      <Stack.Screen
        name={Routes.SendCoinsContacts}
        options={{
          header: (props) => (
            <GenericHeader
              {...props}
              onBack={() => {
                navigation.navigate(Routes.SendCoinsTransactionSetup)
              }}
            />
          ),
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
          header: (props) => (
            <GenericHeader
              {...props}
              onBack={() => {
                navigation.navigate(Routes.SendCoinsTransactionSetup)
              }}
            />
          ),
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
    </Stack.Navigator>
  )
}

export default SendCoinsNavigator
