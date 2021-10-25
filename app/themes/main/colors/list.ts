import chroma from 'chroma-js'

import palette from '../palette'

export default {
  list: {
    border: {
      color: palette.gray60,
    },
    background: {
      color: palette.white,
    },
    separator: {
      bg: palette.gray80,
    },
    item: {
      title: {
        color: palette.black,
      },
      description: {
        color: palette.gray90,
      },
      letter: {
        color: palette.dodgerBlue,
      },
    },
    section: {
      container: {
        bg: palette.gray20,
      },
      text: {
        color: palette.gray100,
      },
    },
    chevronIcon: {
      tintColor: palette.gray100,
    },
  },

  __modes: {
    dark: {
      list: {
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
    },
  },
}
