import axios from 'axios'
import useSWR from 'swr'

import isNil from 'lodash/isNil'

import { COIN } from 'constants/wallet'

import { getCAKEBalance, getUSDTBalance } from 'services/web3/contracts'

function requestURL(wallet: Api.Wallet): string | undefined {
  switch (wallet.coin) {
    case COIN.bitcoin:
      return `https://api.blockcypher.com/v1/btc/main/addrs/${wallet.address}`
    case COIN.ethereum:
      return `https://api.blockcypher.com/v1/eth/main/addrs/${wallet.address}`
    case COIN.tron:
      return `https://api.trongrid.io/v1/accounts/${wallet.address}`
    default:
      return undefined
  }
}

function processResponse(data: any, wallet: Api.Wallet): number | undefined {
  switch (wallet.coin) {
    case COIN.bitcoin:
      return data.final_balance / 10 ** 8
    case COIN.ethereum:
      return data.final_balance / 10 ** 18
    case COIN.tron:
      return data.data?.[0]?.balance / 10 ** 6 // eslint-disable-line no-unsafe-optional-chaining
    default:
      return undefined
  }
}

const fetcher = (url, wallet) => {
  if (wallet.coin === COIN.cake) {
    return getCAKEBalance(wallet.address).then((result) => Number(result))
  }
  if (wallet.coin === COIN.usdt) {
    return getUSDTBalance(wallet.address).then((result) => Number(result))
  }

  return axios.get(url).then((response) => processResponse(response.data, wallet))
}

function useWalletBalance(wallet?: Api.Wallet) {
  const { data: balance, error } = useSWR(wallet ? [requestURL(wallet), wallet] : null, fetcher)

  return { balance, loading: isNil(balance) && !error }
}

export default useWalletBalance
