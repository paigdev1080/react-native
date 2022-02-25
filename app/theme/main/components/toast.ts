import palette from '../palette'

export default {
  container: {
    backgroundColor: {
      default: palette.brandeisBlue,
      error: palette.coralRed,
      success: palette.mountainMeadow,
      warning: palette.mikadoYellow,
    },
    marginHorizontal: {
      default: '16px',
    },
    paddingHorizontal: {
      default: '16px',
    },
    paddingVertical: {
      default: '18px',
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
  },
}
