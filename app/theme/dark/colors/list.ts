import chroma from 'chroma-js'

import palette from '../palette'

export default {
  list: {
    border: {
      color: palette.mirage,
    },
    background: {
      color: palette.mirage,
    },
    separator: {
      bg: chroma(palette.gray80).alpha(0.08).css(),
    },
    item: {
      title: {
        color: palette.white,
      },
      description: {
        color: palette.white,
      },
      letter: {
        color: palette.scienceBlue,
      },
    },
    section: {
      container: {
        bg: palette.mirage,
      },
      text: {
        color: palette.manatee,
      },
    },
  },
}
