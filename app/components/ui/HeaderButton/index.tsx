import styled, { css } from 'styled-components/native'
import {
  margin,
  MarginProps,
  padding,
  PaddingProps,
  styleFn,
  width,
  WidthProps,
} from 'styled-system'

type Props = MarginProps &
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

const HeaderButton = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})<Props>`
  align-items: flex-end;
  justify-content: center;
  height: 36px;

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
