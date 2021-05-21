import palette from '../palette'

export default {
  generic: {
    background: {
      default: palette.deepBlue100,
      colorless: palette.white,
    },
    content: {
      default: palette.white,
      colorless: palette.black,
    },
  },
  __modes: {
    dark: {
      generic: {
        background: {
          colorless: palette.mirageDark,
        },
      },
    },
  },
}
