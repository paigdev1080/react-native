import palette from '../palette'

export default {
  container: {
    backgroundColor: {
      info: {
        default: palette.mikadoYellow,
      },
      error: {
        default: palette.coralRed,
      },
      success: {
        default: palette.mountainMeadow,
      },
      warning: {
        default: palette.brandeisBlue,
      },
    },
    marginHorizontal: {
      default: '16px',
    },
    paddingHorizontal: {
      default: '16px',
    },
    minHeight: {
      default: '56px',
    },
    border: {
      width: {
        default: '0px',
      },
      color: {
        default: palette.night80,
      },
      radius: {
        default: '4px',
      },
    },
  },
  details: {
    paddingVertical: {
      default: '6px',
    },
    paddingRight: {
      default: '6px',
    },
    paddingLeft: {
      default: '8px',
    },
  },
  title: {
    color: {
      default: palette.white,
    },
    fontSize: {
      default: '14px',
    },
  },
  message: {
    color: {
      default: palette.white,
    },
    fontSize: {
      default: '14px',
    },
    hasTitle: {
      marginTop: {
        default: '0px',
      },
    },
  },
}
