import { themeGet } from '@styled-system/theme-get'
import { UIActivityIndicator } from 'react-native-indicators'
import styled from 'styled-components/native'
import { bottom, BottomProps, left, LeftProps, right, RightProps } from 'styled-system'

type FABContainerProps = BottomProps & LeftProps & RightProps

export const FABContainer = styled.View<FABContainerProps>`
  position: absolute;

  ${bottom}
  ${left}
  ${right}
`

export const ItemSeparator = styled.View`
  height: 2px;
  background-color: ${themeGet('colors.divider')};
`

export const Indicator = styled(UIActivityIndicator).attrs((props) => ({
  color: themeGet('colors.accent')(props),
  size: 24,
}))``
