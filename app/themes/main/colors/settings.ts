import palette from '../palette'

export default {
  settings: {
    profileCard: {
      container: {
        bg: palette.white,
      },
      text: {
        color: palette.black,
      },
      chevronIcon: {
        tintColor: palette.gray100,
      },
    },
  },

  __modes: {
    dark: {
      settings: {
        profileCard: {
          container: {
            bg: palette.ebonyClay,
          },
          text: {
            color: palette.white,
          },
        },
      },
    },
  },
}
