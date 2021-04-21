import { CoinType } from 'constants/wallet'

declare global {
  declare namespace App {
    type Coin = keyof typeof CoinType

    interface Wallet {
      id: string
      address: string
      coin: Coin
    }
  }
}
