import { COIN, TW_COIN } from 'constants/wallet'

declare global {
  declare namespace App {
    type Coin = typeof COIN[keyof typeof COIN]
    type TWCoin = typeof TW_COIN[keyof typeof TW_COIN]

    interface Wallet {
      id: string
      twId: TWCoin
      address: string
      coin: Coin
    }
  }
}
