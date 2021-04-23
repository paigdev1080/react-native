import React, { useCallback, useMemo } from 'react'
import { Alert } from 'react-native'
import { useMutation, useQuery } from '@apollo/client'
import { t } from 'i18n-js'
import WAValidator from 'multicoin-address-validator'

import compact from 'lodash/compact'
import concat from 'lodash/concat'
import find from 'lodash/find'
import isEmpty from 'lodash/isEmpty'
import uniqBy from 'lodash/uniqBy'

import addWalletsMutation from 'graphql/mutations/addWallets.graphql'
import walletsQuery from 'graphql/queries/wallets.graphql'

import { COIN, TW_COIN } from 'constants/wallet'

import { showError } from 'services/toast'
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

const TW_COINS = [TW_COIN.bitcoin, TW_COIN.ethereum, TW_COIN.tron]

type WalletPayload = {
  twId: App.TWCoin
  coin: App.Coin
  address: string
}

const createWalletsInput = (accounts: string[]): WalletPayload[] => {
  const findWallet = (coin: string) =>
    find(accounts, (account) => WAValidator.validate(account, coin)) as string | undefined

  const btc = findWallet('btc')
  const etc = findWallet('etc')
  const trx = findWallet('trx')

  return compact([
    btc && {
      twId: TW_COIN.bitcoin,
      coin: COIN.bitcoin,
      address: btc,
    },
    etc && {
      twId: TW_COIN.ethereum,
      coin: COIN.ethereum,
      address: etc,
    },
    trx && {
      twId: TW_COIN.tron,
      coin: COIN.tron,
      address: trx,
    },
  ])
}

function WalletScreen() {
  const [addWallets] = useMutation(addWalletsMutation, {
    update: (cache, { data }) => {
      const prevWallets = cache.readQuery({
        query: walletsQuery,
      })

      cache.writeQuery({
        query: walletsQuery,
        data: {
          wallets: uniqBy(concat(prevWallets.wallets, data.addWallets), 'coin'),
        },
      })
    },
  })

  const { data } = useQuery(walletsQuery, {
    fetchPolicy: 'cache-and-network',
  })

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

      if (!installed) {
        Alert.alert('Info', 'Trust Wallet is not installed') // TODO: localize
        return
      }
    } catch (e) {} // eslint-disable-line no-empty

    const accounts = await Wallet.requestAccounts(TW_COINS)
    const walletsInput = createWalletsInput(accounts)

    if (isEmpty(walletsInput)) {
      return
    }

    try {
      await addWallets({ variables: { wallets: walletsInput } })
    } catch (error) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [addWallets])

  return (
    <Column stretch>
      <SectionControl items={sections} />

      <Column stretch>
        <WalletList p={5} wallets={data?.wallets || []} />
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
