import palette from '../palette'

export default {
  header: {
    container: {
      bg: palette.deepBlue100,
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

  __modes: {
    dark: {
      header: {
        container: {
          bg: palette.mirage,
        },
      },
    },
  },
}
