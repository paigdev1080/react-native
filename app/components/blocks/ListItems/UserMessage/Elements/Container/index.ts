import { TouchableOpacityProps } from 'react-native'
import styled, { css } from 'styled-components/native'
import { padding, PaddingProps, styleFn } from 'styled-system'

type ContainerProps = PaddingProps &
  TouchableOpacityProps & {
    stretch?: boolean
  }

const containerStretchCss: styleFn = ({ stretch }: ContainerProps) =>
  stretch &&
  css`
    flex: 1;
  `

const Container = styled.TouchableOpacity.attrs({
  activeOpacity: 0.8,
})<ContainerProps>`
  ${padding}
  ${containerStretchCss}
`

export default Container
