import React, { useCallback } from 'react'
import { Alert } from 'react-native'

import Wallet from 'services/wallet'

import { Button, ScreenShadowContainer, Text } from 'components/ui'

function WalletScreen() {
  const makeTransaction = async (signingInput: Record<string, any>, coin: any, send = false) => {
    let installed: boolean

    try {
      installed = await Wallet.installed()

      if (installed) {
        const response = await Wallet.signTransaction(signingInput, coin, send)

        if (response) {
          Alert.alert('Transaction', response)
        }
      } else {
        Alert.alert('Info', 'Trust Wallet is not installed')
      }
    } catch (e) {} // eslint-disable-line no-empty
  }

  const getAddresses = useCallback(async () => {
    let installed: boolean

    try {
      installed = await Wallet.installed()

      if (installed) {
        const response = await Wallet.requestAccounts([
          Wallet.CoinType.bitcoin,
          Wallet.CoinType.ethereum,
          Wallet.CoinType.tron,
        ])

        if (response) {
          Alert.alert('Wallets', JSON.stringify(response, null, 2))
        }
      } else {
        Alert.alert('Info', 'Trust Wallet is not installed')
      }
    } catch (e) {} // eslint-disable-line no-empty
  }, [])

  const sendBTC = useCallback(async () => {
    makeTransaction(
      {
        toAddress: 'bc1q8mxale6e9aqtwu0adqd9rucds34w9llzmzsn3z',
        amount: 0.001,
        feeLimit: 0.0001,
      },
      Wallet.CoinType.bitcoin,
      false,
    )
  }, [])

  const sendETH = useCallback(async () => {
    makeTransaction(
      {
        toAddress: '0x7cBcfB28FD35DAD9C67a8f75eD9119f397b9CCeC',
        amount: 0.001,
        feeLimit: 0.0001,
      },
      Wallet.CoinType.ethereum,
      false,
    )
  }, [])

  const sendTRX = useCallback(() => {
    makeTransaction(
      {
        toAddress: 'TKf1cQ1byLmG7TcKeMFu3Swc56r3H5xZc8',
        amount: 0.001,
        feeLimit: 0.0001,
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

      <Button mb={5} title="Get BTC, ETH, TRX wallet addresses" onPress={getAddresses} />
      <Button mb={5} title="Send 0.001 TRX" onPress={sendTRX} />
      <Button mb={5} title="Sign 0.001 ETH" onPress={sendETH} />
      <Button title="Sign 0.001 BTC" onPress={sendBTC} />
    </ScreenShadowContainer>
  )
}

export default WalletScreen
