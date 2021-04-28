import { forPlatform } from 'services/picking'

import palette from '../palette'

export default {
  content: {
    width: {
      default: '45px',
    },
    colors: {
      secondary: [palette.tarawera, palette.veniceBlue],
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
    },
  },

  small: {
    content: {
      width: {
        default: forPlatform({
          ios: '33px',
          android: '36.5px',
        }),
      },
      borderRadius: {
        square: '8px',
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
          default: palette.scienceBlue,
        },
      },
    },
  },
}
