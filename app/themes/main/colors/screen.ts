import palette from 'themes/main/palette'

export default {
  screen: {
    transaction: {
      title: palette.dodgerBlue,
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
}
