import { palette } from '../colors'

export default {
  inner: {
    bg: {
      default: palette.white,
    },
    border: {
      radius: {
        small: '4px',
        default: '8px',
      },
      width: {
        default: '1px',
      },
      color: {
        default: palette.ocean100,
      },
    },
    width: {
      small: '24px',
      default: '32px',
    },
    height: {
      small: '24px',
      default: '32px',
    },
  },
  label: {
    color: {
      default: palette.navy100,
    },
    ml: {
      default: '8px',
    },
    fontSize: {
      small: '12px',
      default: '16px',
    },
  },
  icon: {
    tintColor: {
      default: palette.white,
    },
    width: {
      default: '12px',
    },
    height: {
      default: '8px',
    },
  },
  checked: {
    inner: {
      bg: {
        default: palette.ocean100,
      },
    },
    icon: {
      tintColor: {
        default: palette.white,
      },
    },
  },
  disabled: {
    inner: {
      bg: {
        default: palette.night40,
      },
      border: {
        color: {
          default: palette.night40,
        },
      },
    },
    icon: {
      tintColor: {
        default: palette.night80,
      },
    },
  },
}
