import palette from '../palette'

export default {
  titledHeader: {
    container: {
      bg: palette.white,
    },
    chevronIcon: {
      tintColor: palette.black,
    },
    text: {
      color: palette.black,
    },
    accessoryIcon: {
      tintColor: palette.black,

      active: {
        tintColor: palette.dodgerBlue,
      },
    },
  },

  __modes: {
    dark: {
      titledHeader: {
        container: {
          bg: palette.mirage,
        },
        chevronIcon: {
          tintColor: palette.white,
        },
        text: {
          color: palette.white,
        },
        accessoryIcon: {
          tintColor: palette.white,

          active: {
            tintColor: palette.dodgerBlue,
          },
        },
      },
    },
  },
}
