import { forPlatform } from 'services/picking'

const group = forPlatform({
  ios: {
    primary: 'SFProDisplay',
  },
  android: {
    primary: 'SF-Pro-Display',
  },
})

const style = {
  primary: {
    bold: 'Bold',
    light: 'Light',
    regular: 'Regular',
  },
  secondary: {
    bold: 'Bold',
    light: 'Light',
    regular: 'Regular',
  },
}

const separator = {
  primary: '-',
  secondary: '-',
}

export default {
  group,
  style,
  separator,
}
