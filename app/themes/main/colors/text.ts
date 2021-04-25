import palette from '../palette'

export default {
  textPrimary: palette.black,
  textSecondary: palette.slateGray,
  textNeutral: palette.night60,
  textContrast: palette.white,
  textTitle: palette.black100,
  textDescription: palette.gray80,
  textSection: palette.gray100,

  __modes: {
    dark: {
      textPrimary: palette.white,
      textSection: palette.manatee,
    },
  },
}
