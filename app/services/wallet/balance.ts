import axios from 'axios'
import useSWR from 'swr'

import isNil from 'lodash/isNil'

import { COIN } from 'constants/wallet'

function requestURL(wallet: Api.Wallet): string | null {
  switch (wallet.coin) {
    case COIN.bitcoin:
      return `https://api.blockcypher.com/v1/btc/main/addrs/${wallet.address}`
    case COIN.ethereum:
      return `https://api.blockcypher.com/v1/eth/main/addrs/${wallet.address}`
    case COIN.tron:
      return `https://api.trongrid.io/v1/accounts/${wallet.address}`
    default:
      return null
  }
}

function processResponse(data: any, wallet: Api.Wallet): number | undefined {
  switch (wallet.coin) {
    case 'bitcoin': // Api.Coin.bitcoin:
      return data.final_balance / 10 ** 8
    case 'ethereum': // Api.Coin.ethereum:
      return data.final_balance / 10 ** 18
    case 'tron': // Api.Coin.tron:
      return data.data?.[0]?.balance / 10 ** 6
    default:
      return undefined
  }
}

const fetcher = (url, wallet) =>
  axios.get(url).then((response) => processResponse(response.data, wallet))

function useWalletBalance(wallet?: Api.Wallet) {
  const { data: balance, error } = useSWR(wallet ? [requestURL(wallet), wallet] : null, fetcher)

  return { balance, loading: isNil(balance) && !error }
}

export { useWalletBalance }
