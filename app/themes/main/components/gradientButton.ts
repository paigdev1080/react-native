import { forPlatform } from 'services/picking'

import palette from '../palette'

export default {
  content: {
    width: {
      default: '45px',
    },
    colors: {
      secondary: [palette.tarawera, palette.veniceBlue],
      disabled: [palette.silverChalice, palette.silverChalice],
      default: [palette.blueRibbon, palette.azureRadiance],
    },
    borderRadius: {
      square: '12px',
      default: '9999px',
    },
  },
  icon: {
    tintColor: {
      default: palette.white,
      disabled: palette.slateGray,
    },
  },

  small: {
    content: {
      width: {
        default: forPlatform({
          ios: '33px',
          android: '36px',
        }),
      },
      borderRadius: {
        square: '8px',
        default: forPlatform({
          ios: '16.5px',
          android: '18px',
        }),
      },
    },
  },

  __modes: {
    dark: {
      content: {
        colors: {
          secondary: [palette.mirageDark, palette.mirageDark],
        },
      },
      icon: {
        tintColor: {
          secondary: palette.scienceBlue,
        },
      },
    },
  },
}
