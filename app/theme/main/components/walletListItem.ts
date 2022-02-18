import chroma from 'chroma-js'

import { COIN } from 'constants/wallet'

import palette from '../palette'

export default {
  container: {
    bg: {
      [COIN.bitcoin]: palette.orange,
      [COIN.ethereum]: palette.cornerFlowerBlue,
      [COIN.tron]: palette.tarawera,
      default: palette.tarawera,
    },
  },

  circle: {
    bg: {
      default: chroma(palette.white).alpha(0.07).css(),
    },
  },
}
