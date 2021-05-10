import React, { useCallback } from 'react'
import { Alert } from 'react-native'
import { useMutation, useQuery } from '@apollo/client'
import WAValidator from 'multicoin-address-validator'

import compact from 'lodash/compact'
import concat from 'lodash/concat'
import find from 'lodash/find'
import isEmpty from 'lodash/isEmpty'
import uniqBy from 'lodash/uniqBy'

import addWalletsMutation from 'graphql/mutations/addWallets.graphql'
import walletsQuery from 'graphql/queries/wallets.graphql'

import { COIN, TW_COIN } from 'constants/wallet'

import t from 'services/i18n'
import { showError } from 'services/toast'
import Wallet from 'services/wallet'

import Utils from 'utils'

import { WalletList } from 'components/blocks'
import { Button, Column } from 'components/ui'

type Props = {
  onWalletSelect?: (wallet: App.Wallet) => void
}

type WalletPayload = {
  twId: App.TWCoin
  coin: App.Coin
  address: string
}

const TW_COINS = [TW_COIN.bitcoin, TW_COIN.ethereum, TW_COIN.tron]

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

function WalletScreenHeaderWallets({ onWalletSelect }: Props) {
  const { data: walletsData, loading } = useQuery(walletsQuery, {
    fetchPolicy: 'cache-and-network',
  })
  const [addWallets] = useMutation(addWalletsMutation, {
    update: (cache, { data }) => {
      const prevWalletsData = cache.readQuery<any>({
        query: walletsQuery,
      })
      if (!prevWalletsData) return

      cache.writeQuery({
        query: walletsQuery,
        data: {
          wallets: uniqBy(concat(prevWalletsData.wallets, data.addWallets), 'coin'),
        },
      })
    },
  })

  const handleImport = useCallback(async () => {
    try {
      if (!(await Wallet.installed())) {
        Alert.alert('Info', 'Trust Wallet is not installed') // TODO: localize
        return
      }
    } catch (e) {
      //
    }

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

  if (loading) {
    return null
  }

  return (
    <Column p={5} stretch>
      {isEmpty(walletsData?.wallets) ? (
        <Button mt={5} title="Import" onPress={handleImport} />
      ) : (
        <WalletList wallets={walletsData?.wallets} onSelect={onWalletSelect} />
      )}
    </Column>
  )
}

WalletScreenHeaderWallets.defaultProps = {
  onWalletSelect: undefined,
}

export default WalletScreenHeaderWallets
