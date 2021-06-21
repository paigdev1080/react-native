import palette from '../palette'

export default {
  background: palette.white,
  backgroundSecondary: palette.night20,
  backgroundTertiary: palette.snow,
  backgroundAccent: palette.white,
  backgroundPlate: palette.night40,
  statusBarBackground: palette.clear,
  backgroundSection: palette.gray20,
  backgroundControl: palette.gray20,
  backgroundOverlay: palette.black,

  __modes: {
    dark: {
      background: palette.mirageDark,
      backgroundAccent: palette.mirage,
      backgroundPlate: palette.night60,
      backgroundSection: `${palette.mirage}99`,
    },
  },
}
