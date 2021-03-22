import palette from '../palette'

export default {
  container: {
    backgroundColor: {
      default: palette.white,
    },
    border: {
      color: {
        default: palette.night80,
      },
    },
  },
  title: {
    color: {
      default: palette.night100,
    },
  },
  __modes: {
    dark: {
      container: {
        border: {
          color: {
            default: palette.white,
          },
        },
      },
    },
  },
}
