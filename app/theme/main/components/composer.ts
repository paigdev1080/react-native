import chroma from 'chroma-js'

import { forPlatform } from 'services/picking'

import palette from '../palette'

export default {
  inputContainer: {
    bg: {
      default: palette.whiteSmoke,
    },
  },

  input: {
    color: {
      default: palette.black,
    },
    selectionColor: {
      default: palette.gray90,
    },
    placeholderTextColor: {
      default: palette.gray90,
    },
    fontSize: {
      default: '14px',
    },
    lineHeight: {
      default: forPlatform({
        ios: '17px',
        android: '20.5px',
      }),
    },
  },
}
