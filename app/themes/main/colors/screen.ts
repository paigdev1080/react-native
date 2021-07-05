import palette from 'themes/main/palette'

export default {
  screen: {
    editProfile: {
      statusForm: {
        button: {
          primary: {
            background: palette.dodgerBlue,
          },
          secondary: {
            background: '#cee5ff',
          },
        },
      },
      header: {
        gradientLayer: {
          from: palette.clear,
          to: `${palette.black}7f`,
        },
      },
    },
    transaction: {
      title: palette.dodgerBlue,
    },
    transactionSetup: {
      contactButtonBackground: palette.deepBlue100,
      amountFieldTextColor: palette.black,
    },
    signUpMemo: {
      info: {
        background: palette.pattensBlue,
      },
    },
    checkMemo: {
      textInputColor: palette.black,
    },
    walletInfo: {
      header: {
        walletAddressBackground: '#ebebeb33',
      },
      chart: {
        stroke: '#00aae4',
        areaGradient: '#00aae4',
        label: '#000000',
        intervalSelection: {
          backgroundColor: {
            default: '#ebeef2',
            selected: '#00aae4',
          },
        },
      },
    },
    appGuide: {
      progressBarSection: {
        arrowIcon: {
          tintColor: palette.dodgerBlue,
        },
      },
      previewCircle: {
        from: '#f0f0f0',
        to: '#f9f9f9',
      },
    },
    userGroupProfile: {
      header: {
        gradientLayer: {
          from: palette.clear,
          to: `${palette.black}7f`,
        },
      },
    },
  },
  __modes: {
    dark: {
      screen: {
        transactionSetup: {
          amountFieldTextColor: palette.white,
        },
        checkMemo: {
          textInputColor: palette.white,
        },
      },
    },
  },
}
