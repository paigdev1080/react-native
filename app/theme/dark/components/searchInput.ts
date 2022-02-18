import chroma from 'chroma-js'

import palette from '../palette'

export default {
  container: {
    bg: {
      default: chroma(palette.white).alpha(0.12).css(),
    },
  },
}
