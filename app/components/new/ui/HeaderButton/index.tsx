import { TouchableOpacityProps } from 'react-native'
import styled, { css } from 'styled-components/native'
import { space, SpaceProps, styleFn, width, WidthProps } from 'styled-system'

type Props = SpaceProps &
  TouchableOpacityProps &
  WidthProps & {
    alignStart?: boolean
    onPress?: () => void
  }

const alignStartCss: styleFn = ({ alignStart }: Props) =>
  alignStart &&
  css`
    align-items: flex-start;
  `

const HeaderButton = styled.TouchableOpacity.attrs({
  activeOpacity: 0.8,
})<Props>`
  height: 36px;
  align-items: flex-end;
  justify-content: center;

  ${space}
  ${width}

  ${alignStartCss}
`

export default HeaderButton
