import React, { useCallback } from 'react'
import { Alert } from 'react-native'
import { StackScreenProps } from '@react-navigation/stack'

import Wallet from 'services/wallet'

import { Button, ScreenShadowContainer, Text } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string>

function WalletScreen(props: Props) {
  const makeTransaction = async (signingInput: Record<string, any>, coin: any, send = false) => {
    let installed

    try {
      installed = await Wallet.installed()
    } catch (e) {} // eslint-disable-line no-empty

    if (installed) {
      const response = await Wallet.signTransaction(signingInput, coin, send)

      if (response) {
        Alert.alert('Transaction', response)
      }
    } else {
      Alert.alert('Info', 'Trust Wallet is not installed')
    }
  }

  const sendBTC = useCallback(async () => {
    makeTransaction(
      {
        toAddress: 'bc1q8mxale6e9aqtwu0adqd9rucds34w9llzmzsn3z',
        amount: 0.0000001,
        feeLimit: 1,
      },
      Wallet.CoinType.bitcoin,
      false,
    )
  }, [])

  const sendETH = useCallback(async () => {
    makeTransaction(
      {
        toAddress: '0x7cBcfB28FD35DAD9C67a8f75eD9119f397b9CCeC',
        amount: 0.0000001,
        feeLimit: 1,
      },
      Wallet.CoinType.ethereum,
      false,
    )
  }, [])

  const sendTRX = useCallback(() => {
    makeTransaction(
      {
        toAddress: 'TKf1cQ1byLmG7TcKeMFu3Swc56r3H5xZc8',
        amount: 1,
        feeLimit: 1,
      },
      Wallet.CoinType.tron,
      true,
    )
  }, [])

  return (
    <ScreenShadowContainer p={5}>
      <Text fontSize={2} mb={5} semiBold>
        Wallet and Balance
      </Text>

      <Button mb={5} title="Send 1 TRX" onPress={sendTRX} />
      <Button mb={5} title="Sign 0.0000001 ETH" onPress={sendETH} />
      <Button title="Sign 0.0000001 BTC" onPress={sendBTC} />
    </ScreenShadowContainer>
  )
}

export default WalletScreen
