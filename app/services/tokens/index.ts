import { Coin } from 'constants/enums'

import { TokenInfo } from './interfaces'
import PancakeSwap, { PANCAKE_SWAP_COIN_ADDRESS } from './PancakeSwap'

async function getTokenInfo(coin: Coin): Promise<TokenInfo | null> {
  switch (coin) {
    case Coin.ethereum:
    case Coin.bitcoin:
    case Coin.tron:
    case Coin.CAKE:
    case Coin.BNB:
    case Coin.BEP20USDT:
      return PancakeSwap.getTokenInfo(PANCAKE_SWAP_COIN_ADDRESS[coin])
    default:
      return null
  }
}

export default { getTokenInfo }
