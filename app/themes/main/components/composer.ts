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
      default: palette.gray100,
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

  __modes: {
    dark: {
      inputContainer: {
        bg: {
          default: chroma(palette.alto).alpha(0.12).css(),
        },
      },

      input: {
        color: {
          default: palette.white,
        },
        selectionColor: {
          default: palette.white,
        },
        placeholderTextColor: {
          default: chroma(palette.white).alpha(0.5).css(),
        },
      },
    },
  },
}
