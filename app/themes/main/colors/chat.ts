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
      readIndicator: {
        tintColor: palette.dodgerBlue,
      },
      editedIndicator: {
        tintColor: palette.gray100,
      },
    },

    participantItem: {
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
      readIndicator: {
        tintColor: palette.dodgerBlue,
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

    transactionItem: {
      bubble: {
        bg: palette.white,
        borderColor: palette.whiteSmoke,
      },
      operationType: {
        bg: '#19d07e',
        borderColor: '#00ab5e',

        request: {
          bg: '#0073f7',
          borderColor: '#0460c9',
        },
      },
      operationTypeIcon: {
        tintColor: palette.white,
      },
      operationName: {
        color: '#19d07e',

        request: {
          color: '#0073f7',
        },
      },
      state: {
        color: palette.silverChalice,
      },
      time: {
        color: palette.gray100,

        unread: {
          color: palette.dodgerBlue,
        },
      },
    },

    conversationItem: {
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
      readIndicator: {
        tintColor: palette.dodgerBlue,
      },
    },

    separator: {
      color: palette.gray80,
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

        transactionItem: {
          bubble: {
            bg: chroma(palette.alto).alpha(0.12).css(),
            borderColor: palette.clear,
          },
        },

        conversationItem: {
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
    },
  },
}
