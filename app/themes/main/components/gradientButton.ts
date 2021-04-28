import palette from '../palette'

export default {
  content: {
    width: {
      default: '45px',
    },
    colors: {
      secondary: ['#073453', '#0A4D7A'],
      default: ['#0057FF', '#009FFF'],
    },
    borderRadius: {
      square: '12px',
      default: '22.5px',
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
        default: '33px',
      },
      borderRadius: {
        square: '8px',
        default: '16.5px',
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
