import palette from 'themes/main/palette'

export default {
  screen: {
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
  },
  __modes: {
    dark: {
      screen: {
        transactionSetup: {
          amountFieldTextColor: palette.white,
        },
      },
    },
  },
}
