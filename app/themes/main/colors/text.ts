import palette from '../palette'

export default {
  textPrimary: palette.black,
  textSecondary: palette.slateGray,
  textNeutral: palette.night60,
  textContrast: palette.white,
  textTitle: palette.black100,

  __modes: {
    dark: {
      textPrimary: palette.white,
    },
  },
}
