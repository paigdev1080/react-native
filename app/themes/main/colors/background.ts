import chroma from 'chroma-js'

import palette from '../palette'

export default {
  background: palette.white,
  backgroundAccent: palette.white,
  backgroundPlate: palette.night40,
  statusBarBackground: palette.clear,
  backgroundSection: palette.gray20,

  __modes: {
    dark: {
      background: palette.mirageDark,
      backgroundAccent: palette.mirage,
      backgroundPlate: palette.night60,
      backgroundSection: chroma(palette.mirage).alpha(0.6).css(),
    },
  },
}
