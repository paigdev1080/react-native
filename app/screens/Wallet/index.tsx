import React, { useCallback, useMemo, useState } from 'react'
import { Alert } from 'react-native'

import map from 'lodash/map'

import { CoinType } from 'constants/wallet'

import Wallet from 'services/wallet'

import Utils from 'utils'

import { SectionControl } from 'components/blocks'
import WalletList from 'components/blocks/WalletList'
import { Button, Column } from 'components/ui'

import { Footer } from './styles'

enum Sections {
  wallet = 'wallet',
  transactions = 'transactions',
}

const WALLET_COINS = [Wallet.CoinType.bitcoin, Wallet.CoinType.ethereum, Wallet.CoinType.tron]
const APP_COINS = [CoinType.bitcoin, CoinType.ethereum, CoinType.tron]

const normalizeAccounts = (accounts: string[]): App.Wallet[] =>
  map(accounts, (item, index) => ({
    id: Utils.String.uuidv4(),
    coin: APP_COINS[index],
    address: item,
  }))

// [
//   { id: '1', address: '21321321', coin: 'bitcoin' },
//   { id: '2', address: '2132132dsda1', coin: 'ethereum' },
//   { id: '3', address: '232132dsda1', coin: 'tron' },
// ]

function WalletScreen() {
  const [wallets, setWallets] = useState<App.Wallet[]>([])

  // TODO: localize
  const sections = useMemo(
    () => [
      { value: Sections.wallet, label: 'Wallet' },
      {
        value: Sections.transactions,
        label: 'Transactions',
      },
    ],
    [],
  )

  const handleImport = useCallback(async () => {
    let installed: boolean

    try {
      installed = await Wallet.installed()

      if (installed) {
        const response = await Wallet.requestAccounts(WALLET_COINS)

        if (response) {
          setWallets(normalizeAccounts(response))
        }
      } else {
        Alert.alert('Info', 'Trust Wallet is not installed') // TODO: localize
      }
    } catch (e) {} // eslint-disable-line no-empty
  }, [])

  return (
    <Column stretch>
      <SectionControl items={sections} />

      <Column stretch>
        <WalletList p={5} wallets={wallets} />
      </Column>

      <Footer p={5}>
        <Button title="Import" onPress={handleImport} />
      </Footer>
    </Column>
  )
}

export default WalletScreen

// const makeTransaction = async (signingInput: Record<string, any>, coin: any, send = false) => {
//   let installed: boolean

//   try {
//     installed = await Wallet.installed()

//     if (installed) {
//       const response = await Wallet.signTransaction(signingInput, coin, send)

//       if (response) {
//         Alert.alert('Transaction', response)
//       }
//     } else {
//       Alert.alert('Info', 'Trust Wallet is not installed')
//     }
//   } catch (e) {} // eslint-disable-line no-empty
// }

// const sendBTC = useCallback(async () => {
//   makeTransaction(
//     {
//       toAddress: 'bc1q8mxale6e9aqtwu0adqd9rucds34w9llzmzsn3z',
//       amount: 0.001,
//       feeLimit: 0.0001,
//     },
//     Wallet.CoinType.bitcoin,
//     false,
//   )
// }, [])

// const sendETH = useCallback(async () => {
//   makeTransaction(
//     {
//       toAddress: '0x7cBcfB28FD35DAD9C67a8f75eD9119f397b9CCeC',
//       amount: 0.001,
//       feeLimit: 0.0001,
//     },
//     Wallet.CoinType.ethereum,
//     false,
//   )
// }, [])

// const sendTRX = useCallback(() => {
//   makeTransaction(
//     {
//       toAddress: 'TKf1cQ1byLmG7TcKeMFu3Swc56r3H5xZc8',
//       amount: 0.001,
//       feeLimit: 0.0001,
//     },
//     Wallet.CoinType.tron,
//     true,
//   )
// }, [])

/* <ScreenShadowContainer p={5}>
<Button mb={5} title="Get BTC, ETH, TRX wallet addresses" onPress={getAddresses} />
<Button mb={5} title="Send 0.001 TRX" onPress={sendTRX} />
<Button mb={5} title="Sign 0.001 ETH" onPress={sendETH} />
<Button title="Sign 0.001 BTC" onPress={sendBTC} />
</ScreenShadowContainer> */
