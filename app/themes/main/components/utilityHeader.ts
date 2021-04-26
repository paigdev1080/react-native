import chroma from 'chroma-js'

import palette from '../palette'

export default {
  container: {
    bg: {
      default: palette.deepBlue100,
    },
  },
  chevronIcon: {
    tintColor: {
      default: palette.white,
    },
  },

  __modes: {
    dark: {
      container: {
        bg: {
          default: palette.mirage,
        },
      },
    },
  },
}
