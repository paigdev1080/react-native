import chroma from 'chroma-js'

import palette from '../palette'

export default {
  chat: {
    bubble: {
      bg: palette.whiteSmoke,

      incoming: {
        bg: palette.pattensBlue,
      },
    },
    content: {
      color: palette.black,
    },
    time: {
      color: palette.gray100,
    },
    indicator: {
      color: palette.dodgerBlue,
    },
  },

  __modes: {
    dark: {
      chat: {
        bubble: {
          bg: chroma(palette.alto).alpha(0.12).css(),

          incoming: {
            bg: palette.dodgerBlue,
          },
        },
        content: {
          color: palette.white,
        },
      },
    },
  },
}
