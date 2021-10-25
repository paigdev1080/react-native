import palette from '../palette'

export default {
  textPrimary: palette.black,
  textSecondary: palette.slateGray,
  textTertiary: palette.darkBlue,
  textNeutral: palette.night60,
  textContrast: palette.white,
  textTitle: palette.black100,
  textDescription: palette.gray90,
  textSection: palette.gray100,
  textPlaceholder: palette.gray100,
  textAppGuide: palette.charcoal,
  textDustyGrey: palette.dustyGray,
  textJade: palette.jade,

  textSuccess: palette.dodgerBlue,
  textDanger: palette.hardRed,

  __modes: {
    dark: {
      textPrimary: palette.white,
      textSection: palette.manatee,
    },
  },
}
