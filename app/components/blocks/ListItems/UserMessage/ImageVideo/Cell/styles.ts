import { TouchableOpacityProps } from 'react-native'
import { themeGet } from '@styled-system/theme-get'
import styled, { css } from 'styled-components/native'
import { margin, MarginProps, styleFn } from 'styled-system'

import { Image as ImageUI } from 'components/ui'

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

export const Container = styled.TouchableOpacity.attrs({
  activeOpacity: 0.8,
})<ContainerProps>`
  border-radius: ${themeGet('space.3')}px;
  background-color: ${themeGet('colors.overlay')};

  ${margin}

  ${containerAspectRatioCss}
  ${containerStretchCss}
`

export const Image = styled(ImageUI)`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  border-radius: ${themeGet('space.3')}px;
`
