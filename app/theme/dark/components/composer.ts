import chroma from 'chroma-js'

import palette from '../palette'

export default {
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
}
