import chroma from 'chroma-js'

import palette from '../palette'

export default {
  content: {
    borderColor: {
      default: palette.silverChalice,
    },

    checked: {
      bg: {
        default: palette.dodgerBlue,
      },
      borderColor: {
        default: palette.dodgerBlue,
      },
    },
  },

  checkmark: {
    checked: {
      tintColor: {
        default: palette.white,
      },
    },
  },

  __modes: {
    dark: {
      content: {
        borderColor: {
          default: chroma(palette.gray80).alpha(0.2).css(),
        },
      },
    },
  },
}
