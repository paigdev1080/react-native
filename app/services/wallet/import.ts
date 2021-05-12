import WAValidator from 'multicoin-address-validator'

import compact from 'lodash/compact'
import concat from 'lodash/concat'
import find from 'lodash/find'
import isEmpty from 'lodash/isEmpty'
import uniqBy from 'lodash/uniqBy'

import addWalletsMutation from 'graphql/mutations/addWallets.graphql'
import walletsQuery from 'graphql/queries/wallets.graphql'

import { COIN, TW_COIN } from 'constants/wallet'

import Shared from 'services/shared'
import Wallet from 'services/wallet/index'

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

async function importWallets() {
  const accounts = await Wallet.requestAccounts(TW_COINS)
  const walletsInput = createWalletsInput(accounts)
  if (isEmpty(walletsInput)) {
    return
  }

  await Shared.getClient().mutate({
    mutation: addWalletsMutation,
    variables: { wallets: walletsInput },
    update: (cache, { data }) => {
      const prevWalletsData = cache.readQuery<any>({
        query: walletsQuery,
      })
      console.log({ prevWalletsData })
      if (!prevWalletsData) return

      cache.writeQuery({
        query: walletsQuery,
        data: {
          wallets: uniqBy(concat(prevWalletsData.wallets, data.addWallets), 'coin'),
        },
      })
    },
  })
}

export default importWallets
