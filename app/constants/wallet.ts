import * as TWCore from '@trustwallet/wallet-core'

export const COIN = {
  bitcoin: 'bitcoin',
  ethereum: 'ethereum',
  tron: 'tron',
} as const

export const TW_COIN = {
  bitcoin: TWCore.CoinType.bitcoin.toString(),
  ethereum: TWCore.CoinType.ethereum.toString(),
  tron: TWCore.CoinType.tron.toString(),
} as const
