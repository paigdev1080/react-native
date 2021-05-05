import palette from '../palette'

export default {
  header: {
    statusBar: {
      color: 'light-content',

      colorless: {
        color: 'dark-content',
      },
    },
    container: {
      bg: palette.deepBlue100,

      colorless: {
        bg: palette.white,
      },
    },
    chevronIcon: {
      tintColor: palette.white,

      colorless: {
        tintColor: palette.black,
      },
    },
    actionIcon: {
      tintColor: palette.white,

      colorless: {
        tintColor: palette.black,
      },
    },
    text: {
      color: palette.white,

      colorless: {
        color: palette.black,
      },
    },
    accessoryIcon: {
      tintColor: palette.white,

      active: {
        tintColor: palette.dodgerBlue,
      },
      colorless: {
        tintColor: palette.black,
      },
    },
  },

  __modes: {
    dark: {
      header: {
        statusBar: {
          color: 'light-content',

          colorless: {
            color: 'light-content',
          },
        },
        container: {
          bg: palette.mirage,

          colorless: {
            bg: palette.mirage,
          },
        },
        chevronIcon: {
          colorless: {
            tintColor: palette.white,
          },
        },
        text: {
          colorless: {
            color: palette.white,
          },
        },
        accessoryIcon: {
          active: {
            tintColor: palette.dodgerBlue,
          },
          colorless: {
            tintColor: palette.white,
          },
        },
      },
    },
  },
}
