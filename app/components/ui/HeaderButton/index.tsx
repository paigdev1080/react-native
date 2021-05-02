import { TouchableOpacity } from 'react-native-gesture-handler'
import styled, { css } from 'styled-components/native'
import { padding, PaddingProps, styleFn, width, WidthProps } from 'styled-system'

type Props = PaddingProps &
  WidthProps & {
    left?: boolean
    onPress?: () => void
  }

const headerButtonLeftCss: styleFn = ({ left }) =>
  left &&
  css`
    align-items: flex-start;
  `

const HeaderButton = styled(TouchableOpacity).attrs({
  activeOpacity: 0.7,
})<Props>`
  align-items: flex-end;
  justify-content: center;
  height: 100%;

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
