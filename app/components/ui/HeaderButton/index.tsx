import { FunctionComponent } from 'react'
import styled, { css } from 'styled-components/native'
import {
  BackgroundColorProps,
  color,
  margin,
  MarginProps,
  padding,
  PaddingProps,
  styleFn,
  width,
  WidthProps,
} from 'styled-system'

type Props = BackgroundColorProps &
  MarginProps &
  PaddingProps &
  WidthProps & {
    left?: boolean
    onPress?: () => void
  }

const headerButtonLeftCss: styleFn = ({ left }) =>
  left &&
  css`
    align-items: flex-start;
  `

const HeaderButton: FunctionComponent<Props> = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})<Props>`
  align-items: flex-end;
  justify-content: center;
  height: 36px;

  ${color}
  ${margin}
  ${padding}
  ${width}
  ${headerButtonLeftCss}
`

HeaderButton.defaultProps = {
  left: false,
  width: 36,
  onPress: undefined,
}

export default HeaderButton
