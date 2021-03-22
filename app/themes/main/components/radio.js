import { palette } from '../colors'

export default {
  inner: {
    bg: {
      default: palette.white,
    },
    border: {
      radius: {
        small: '12px',
        default: '16px',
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
  indicator: {
    width: {
      small: '16px',
      default: '20px',
    },
    height: {
      small: '16px',
      default: '20px',
    },
    bg: {
      default: palette.clear,
    },
    border: {
      radius: {
        small: '8px',
        default: '10px',
      },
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
  checked: {
    indicator: {
      bg: {
        default: palette.ocean100,
      },
    },
  },
  disabled: {
    inner: {
      border: {
        color: {
          default: palette.night40,
        },
      },
    },
    indicator: {
      bg: {
        default: palette.night40,
      },
    },
  },
}
