import chroma from 'chroma-js'

import palette from '../palette'

export default {
  chat: {
    userMessageItem: {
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

    dateSeparatorItem: {
      content: {
        bg: palette.outerSpace,
        borderColor: palette.outerSpace,
      },
      line: {
        bg: palette.outerSpace,
      },
      date: {
        color: chroma(palette.white).alpha(0.6).css(),
      },
    },

    transactionItem: {
      bubble: {
        bg: chroma(palette.alto).alpha(0.12).css(),
        borderColor: palette.clear,
      },
    },

    channelItem: {
      message: {
        color: chroma(palette.white).alpha(0.6).css(),

        unread: {
          color: palette.white,
        },
      },
      time: {
        color: chroma(palette.white).alpha(0.6).css(),

        unread: {
          color: palette.white,
        },
      },
    },

    separator: {
      color: chroma(palette.gray80).alpha(0.08).css(),
    },
  },
}
