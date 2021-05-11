import { useCallback, useEffect, useMemo, useState } from 'react'
import { useQuery } from '@apollo/client'
import axios from 'axios'
import useSWR from 'swr'

import keyBy from 'lodash/keyBy'
import toNumber from 'lodash/toNumber'

import walletsQuery from 'graphql/queries/wallets.graphql'

import { COIN_SYMBOLS } from 'constants/values'
import { COIN } from 'constants/wallet'

import useWalletBalance from './balance'

const CURRENCY = 'USDT'

async function fetchPrice(coin: string) {
  const coinSymbol = COIN_SYMBOLS[coin]
  if (!coinSymbol) return undefined

  const response = await axios.get(
    `https://api.binance.com/api/v3/avgPrice?symbol=${coinSymbol}${CURRENCY}`,
  )

  return toNumber(response.data?.price)
}

function useWalletValue() {
  const [value, setValue] = useState(0)
  const { data: walletsData } = useQuery(walletsQuery)

  const walletsByCoin = useMemo(() => keyBy(walletsData?.wallets, (wallet) => wallet.coin), [
    walletsData,
  ])

  const { balance: bitcoinBalance } = useWalletBalance(walletsByCoin[COIN.bitcoin])
  const { balance: ethereumBalance } = useWalletBalance(walletsByCoin[COIN.ethereum])
  const { balance: tronBalance } = useWalletBalance(walletsByCoin[COIN.tron])

  const loadValue = useCallback(async () => {
    const bitcoinPrice = await fetchPrice(COIN.bitcoin)
    const ethereumPrice = await fetchPrice(COIN.ethereum)
    const tronPrice = await fetchPrice(COIN.tron)

    setValue(
      (bitcoinBalance ?? 0) * (bitcoinPrice ?? 0) +
        (ethereumBalance ?? 0) * (ethereumPrice ?? 0) +
        (tronBalance ?? 0) * (tronPrice ?? 0),
    )
  }, [bitcoinBalance, ethereumBalance, tronBalance])

  useEffect(() => {
    loadValue()
  }, [loadValue, bitcoinBalance, ethereumBalance, tronBalance])

  return { value, refresh: loadValue }
}

// TODO: find a better name
function useTransactionValue(amount?: number, coin?: App.Coin) {
  // NOTE: passing array here to prevent SWR storage pollution
  const { data: price } = useSWR(coin ? [coin, 'useTransactionValue'] : null, fetchPrice)
  // --

  return useMemo(() => (!amount || !price ? undefined : amount * price), [amount, price])
}

export default useWalletValue
export { useTransactionValue }
