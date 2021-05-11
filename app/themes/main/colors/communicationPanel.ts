import palette from '../palette'

export default {
  communicationPanel: {
    container: {
      bg: palette.white,
    },
    methodIconContainer: {
      bg: '#e2f0ff',
    },
    methodIcon: {
      tintColor: palette.dodgerBlue,
    },
  },

  __modes: {
    dark: {
      communicationPanel: {
        container: {
          bg: '#2a3849',
        },
      },
    },
  },
}
