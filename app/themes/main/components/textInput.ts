import palette from '../palette'

export default {
  inner: {
    backgroundColor: {
      default: palette.white,
    },
    height: {
      default: '48px',
    },
    border: {
      radius: {
        default: '4px',
      },
      width: {
        default: '1px',
      },
      color: {
        default: palette.night60,
      },
      alertnativeColor: {
        default: palette.gray60,
      },
    },
  },
  stack: {
    marginTop: {
      default: '0px',
    },
    marginHorizontal: {
      default: '16px',
    },
  },
  input: {
    selectionColor: {
      default: palette.dodgerBlue,
    },
    height: {
      default: '30px',
    },
    color: {
      default: palette.night100,
    },
    fontSize: {
      default: '16px',
    },
  },
  labelContainer: {
    top: {
      default: `5px`,
    },
    scale: {
      default: 1,
    },
    translateY: {
      default: 8,
    },
  },
  label: {
    color: {
      default: palette.night60,
    },
    fontSize: {
      default: '16px',
    },
    backgroundColor: {
      default: palette.white,
    },
  },
  active: {
    labelContainer: {
      scale: {
        default: 0.8,
      },
      translateY: {
        default: -15,
      },
    },
    label: {
      fontSize: {
        default: '12px',
      },
    },
  },
  focused: {
    inner: {
      border: {
        color: {
          default: palette.dodgerBlue,
        },
      },
    },
  },
  error: {
    inner: {
      border: {
        color: {
          default: palette.redOrange,
        },
      },
    },
  },
  disabled: {
    inner: {
      backgroundColor: {
        default: palette.night20,
      },
    },
    input: {
      color: {
        default: palette.night60,
      },
    },
  },
  leftAccessory: {
    paddingLeft: {
      default: '16px',
    },
    paddingRight: {
      default: 0,
    },
  },
  rightAccessory: {
    paddingLeft: {
      default: 0,
    },
    paddingRight: {
      default: '16px',
    },
  },
  siblingAbove: {
    inner: {
      borderTopWidth: {
        default: '0.5px',
      },
    },
  },
  siblingBelow: {
    inner: {
      borderBottomWidth: {
        default: '0.5px',
      },
    },
  },
  __modes: {
    dark: {
      inner: {
        backgroundColor: {
          default: palette.night100,
        },
      },
      input: {
        color: {
          default: palette.white,
        },
      },
    },
  },
}
