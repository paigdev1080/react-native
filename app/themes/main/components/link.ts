import palette from '../palette'

export default {
  title: {
    fontSize: {
      default: '16px',
    },
    lineHeight: {
      default: '19px',
    },
    color: {
      neutral: palette.night60,
      default: palette.flamingo75,
    },
  },
  pressed: {
    title: {
      color: {
        neutral: palette.night80,
        default: palette.flamingo100,
      },
    },
    icon: {
      tintColor: {
        neutral: palette.night80,
        default: palette.flamingo100,
      },
    },
  },
  disabled: {
    title: {
      color: {
        default: palette.night40,
      },
    },
    icon: {
      tintColor: {
        default: palette.night40,
      },
    },
  },
  icon: {
    tintColor: {
      neutral: palette.night60,
      default: palette.flamingo75,
    },
  },
  leftIcon: {
    paddingRight: {
      default: '8px',
    },
  },
  rightIcon: {
    paddingLeft: {
      default: '8px',
    },
  },
}
