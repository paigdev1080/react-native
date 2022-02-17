import { forPlatform } from 'services/picking'

const group = forPlatform({
  ios: {
    primary: 'Inter',
    secondary: 'SFProDisplay',
  },
  android: {
    primary: 'Inter',
    secondary: 'SF-Pro-Display',
  },
})

const style = {
  primary: {
    bold: 'Bold',
    semiBold: 'SemiBold',
    medium: 'Medium',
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
