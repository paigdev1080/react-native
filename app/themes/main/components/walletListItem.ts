import chroma from 'chroma-js'

import { CoinType } from 'constants/wallet'

import palette from '../palette'

export default {
  container: {
    bg: {
      [CoinType.bitcoin]: palette.orange,
      [CoinType.ethereum]: palette.cornerFlowerBlue,
      [CoinType.tron]: palette.tarawera,
      default: palette.tarawera,
    },
  },

  circle: {
    bg: {
      default: chroma(palette.white).alpha(0.07).css(),
    },
  },
}
