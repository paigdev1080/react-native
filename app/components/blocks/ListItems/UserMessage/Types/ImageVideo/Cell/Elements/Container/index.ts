import { TouchableOpacityProps } from 'react-native'
import { themeGet } from '@styled-system/theme-get'
import styled, { css } from 'styled-components/native'
import { margin, MarginProps, styleFn } from 'styled-system'

export type ContainerProps = MarginProps &
  TouchableOpacityProps & {
    aspectRatio?: number
    stretch?: boolean
  }

const containerStretchCss: styleFn = ({ stretch }: ContainerProps) =>
  stretch &&
  css`
    flex: 1;
  `

const containerAspectRatioCss: styleFn = ({ aspectRatio }: ContainerProps) =>
  aspectRatio &&
  css`
    aspect-ratio: ${aspectRatio};
  `

const Container = styled.TouchableOpacity.attrs({
  activeOpacity: 0.8,
})<ContainerProps>`
  border-radius: ${themeGet('space.3')}px;
  background-color: ${themeGet('colors.overlay')};

  ${margin}

  ${containerAspectRatioCss}
  ${containerStretchCss}
`

export default Container
