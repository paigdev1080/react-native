import axios from 'axios'
import { DateTime } from 'luxon'

import { Coin } from 'constants/enums'

import { TokenInfo } from './interfaces'

export const PANCAKE_SWAP_COIN_ADDRESS = {
  [Coin.ethereum]: '0x2170Ed0880ac9A755fd29B2688956BD959F933F8',
  [Coin.bitcoin]: '0x7130d2A12B9BCbFAe4f2634d864A1Ee1Ce3Ead9c',
  [Coin.tron]: '0x85EAC5Ac2F758618dFa09bDbe0cf174e7d574D5B',
  [Coin.CAKE]: '0x0E09FaBB73Bd3Ade0a17ECC321fD13a19e81cE82',
  [Coin.BNB]: '0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c',
  [Coin.BEP20USDT]: '0x55d398326f99059fF775485246999027B3197955',
}

const API_URL = 'https://api.pancakeswap.info/api/v2'

async function getTokenInfo(tokenId: string): Promise<TokenInfo> {
  try {
    const result = (await axios.get(`${API_URL}/tokens/${tokenId}`)).data

    return {
      name: result?.data?.name,
      symbol: result?.data?.symbol,
      price: result?.data?.price,
      priceBNB: result?.data?.price_BNB,
      updatedAt: DateTime.fromMillis(result?.updated_at),
    }
  } catch (error: any) {
    // eslint-disable-next-line no-console
    console.error(`Failed to get token info`, error)
    throw error
  }
}

export default { getTokenInfo }
