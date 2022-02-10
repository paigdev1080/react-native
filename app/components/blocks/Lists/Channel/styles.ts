import { themeGet } from '@styled-system/theme-get'
import { UIActivityIndicator } from 'react-native-indicators'
import styled from 'styled-components/native'

export const ItemSeparator = styled.View`
  height: 1px;
  background-color: ${themeGet('colors.list.separator.bg')};
`

export const Indicator = styled(UIActivityIndicator).attrs((props) => ({
  color: themeGet('colors.chat.indicator.color')(props),
  size: 24,
}))``
