import palette from '../palette'

export default {
  socialButtonBackground: palette.white,
  socialButtonBorder: palette.night60,
  socialButtonTitle: palette.night100,

  __modes: {
    dark: {
      socialButtonBackground: palette.night80,
      socialButtonBorder: palette.night80,
      socialButtonTitle: palette.white,
    },
  },
}
