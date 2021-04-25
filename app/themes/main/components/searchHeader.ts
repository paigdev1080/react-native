import chroma from 'chroma-js'

import palette from '../palette'

export default {
  container: {
    bg: {
      default: palette.deepBlue100,
    },
  },
  input: {
    bg: {
      default: chroma(palette.white).alpha(0.3).css(),
    },
    color: {
      default: palette.white,
    },
    selectionColor: {
      default: palette.white,
    },
    placeholderTextColor: {
      default: chroma(palette.white).alpha(0.5).css(),
    },
    fontSize: {
      default: '14px',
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

      input: {
        bg: {
          default: chroma(palette.white).alpha(0.12).css(),
        },
      },
    },
  },
}
