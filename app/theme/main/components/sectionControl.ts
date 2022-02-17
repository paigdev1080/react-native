import palette from '../palette'

export default {
  title: {
    color: {
      default: {
        default: palette.silver,
        light: `${palette.white}80`,
      },
      active: {
        default: palette.deepBlue80,
        light: palette.white,
      },
    },
  },
  indicatorColor: { default: palette.deepBlue80, light: palette.white },
}
