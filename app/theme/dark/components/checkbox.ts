import chroma from 'chroma-js'

import palette from '../palette'

export default {
  content: {
    borderColor: {
      default: chroma(palette.gray80).alpha(0.2).css(),
    },
  },
}
