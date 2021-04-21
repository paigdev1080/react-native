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
}
