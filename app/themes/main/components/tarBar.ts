import palette from '../palette'

export default {
  container: {
    bg: {
      default: palette.white,
    },
  },
  focusMarker: {
    bg: {
      default: palette.white,
    },
  },
  iconWrapper: {
    bg: {
      default: palette.white,
      focused: palette.tarawera,
    },
  },
  icon: {
    tintColor: {
      default: palette.silverChalice,
      focused: palette.white,
    },
  },
  label: {
    color: {
      default: palette.deepBlue40,
      focused: palette.tarawera,
    },
  },

  __modes: {
    dark: {
      container: {
        bg: {
          default: palette.deepBlue100,
        },
      },
      focusMarker: {
        bg: {
          default: palette.deepBlue100,
        },
      },
      iconWrapper: {
        bg: {
          default: palette.deepBlue100,
          focused: palette.mirageDark,
        },
      },
      icon: {
        tintColor: {
          default: palette.deepBlue40,
          focused: palette.dodgerBlue,
        },
      },
      label: {
        color: {
          default: palette.deepBlue40,
          focused: palette.dodgerBlue,
        },
      },
    },
  },
}
