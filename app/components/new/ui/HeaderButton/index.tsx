import { TouchableOpacityProps } from 'react-native'
import styled, { css } from 'styled-components/native'
import { layout, LayoutProps, space, SpaceProps, styleFn } from 'styled-system'

type Props = LayoutProps &
  SpaceProps &
  TouchableOpacityProps & {
    alignStart?: boolean
    onPress?: () => void
  }

const alignStartCss: styleFn = ({ alignStart }: Props) =>
  alignStart &&
  css`
    align-items: flex-start;
  `

const HeaderButton = styled.TouchableOpacity<Props>`
  align-items: center;
  justify-content: center;

  ${layout}
  ${space}

  ${alignStartCss}
`

export default HeaderButton
