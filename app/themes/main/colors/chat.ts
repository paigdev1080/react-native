import chroma from 'chroma-js'

import palette from '../palette'

export default {
  chat: {
    userMessageItem: {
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
    },

    dateSeparatorItem: {
      content: {
        bg: palette.white,
        borderColor: palette.whisper,
      },
      line: {
        bg: palette.whisper,
      },
      date: {
        color: palette.gray100,
      },
    },

    conversationItem: {
      separator: {
        color: palette.gray80,
      },
      message: {
        color: palette.gray100,

        unread: {
          color: palette.black,
        },
      },
      time: {
        color: palette.gray100,

        unread: {
          color: palette.dodgerBlue,
        },
      },
      unreadCounterContainer: {
        bg: palette.dodgerBlue,
      },
      unreadCounterValue: {
        color: palette.white,
      },
    },

    indicator: {
      color: palette.dodgerBlue,
    },
  },

  __modes: {
    dark: {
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

        conversationItem: {
          separator: {
            color: chroma(palette.gray80).alpha(0.08).css(),
          },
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
      },
    },
  },
}
