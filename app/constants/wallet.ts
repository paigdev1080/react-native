import * as TWCore from '@trustwallet/wallet-core'

export const COIN = {
  bitcoin: 'bitcoin',
  ethereum: 'ethereum',
  tron: 'tron',
} as const

export const TW_COIN = {
  bitcoin: TWCore.CoinType.bitcoin,
  ethereum: TWCore.CoinType.ethereum,
  tron: TWCore.CoinType.tron,
} as const
