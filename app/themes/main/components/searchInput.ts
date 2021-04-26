import chroma from 'chroma-js'

import palette from '../palette'

export default {
  container: {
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

  __modes: {
    dark: {
      container: {
        bg: {
          default: chroma(palette.white).alpha(0.12).css(),
        },
      },
    },
  },
}
