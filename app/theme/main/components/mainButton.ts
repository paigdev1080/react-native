import palette from '../palette'

export default {
  container: {
    backgroundColor: {
      tertiary: palette.dodgerBlue,
      default: palette.deepBlue100,
    },
    height: {
      default: '40px',
      primary: '56px',
      secondary: '40px',
    },
  },
  title: {
    color: {
      default: palette.white,
    },
    fontSize: {
      default: '16px',
      primary: '16px',
      secondary: '14px',
    },
  },
  disabled: {
    container: {
      backgroundColor: {
        default: palette.platinum,
      },
    },
    title: {
      color: {
        default: palette.philippineGray,
      },
    },
  },
}
