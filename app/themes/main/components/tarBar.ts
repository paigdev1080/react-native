import palette from '../palette'

export default {
  container: {
    backgroundColor: {
      default: palette.white,
    },
  },
  FocusMarker: {
    backgroundColor: {
      default: palette.white,
    },
  },
  iconWrapper: {
    backgroundColor: {
      default: palette.white,
      focused: palette.deepBlue100,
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
      default: palette.silverChalice,
      focused: palette.deepBlue100,
    },
  },
  __modes: {
    dark: {
      container: {
        backgroundColor: {
          default: palette.deepBlue100,
        },
      },
      FocusMarker: {
        backgroundColor: {
          default: palette.deepBlue100,
        },
      },
      iconWrapper: {
        backgroundColor: {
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
