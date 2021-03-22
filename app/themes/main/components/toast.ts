import palette from '../palette'

export default {
  container: {
    backgroundColor: {
      default: palette.white,
    },
    marginHorizontal: {
      default: '16px',
    },
    minHeight: {
      default: '60px',
    },
    border: {
      width: {
        default: '1px',
      },
      color: {
        default: palette.night80,
      },
      radius: {
        default: '12px',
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
  },
  title: {
    color: {
      default: palette.night100,
    },
    fontSize: {
      default: '16px',
    },
  },
  message: {
    color: {
      default: palette.night100,
    },
    fontSize: {
      default: '12px',
    },
    hasTitle: {
      marginTop: {
        default: '8px',
      },
    },
  },
  indicatorContainer: {
    paddingVertical: {
      default: '12px',
    },
    paddingHorizontal: {
      default: '8px',
    },
  },
  indicator: {
    size: {
      default: '8px',
    },
    backgroundColor: {
      info: palette.flamingo75,
      error: palette.redOrange,
      default: palette.shamrock,
    },
    border: {
      radius: {
        default: '4px',
      },
    },
  },
  __modes: {
    dark: {
      container: {
        backgroundColor: {
          default: palette.night100,
        },
      },
      title: {
        color: {
          default: palette.white,
        },
      },
      message: {
        color: {
          default: palette.white,
        },
      },
    },
  },
}
