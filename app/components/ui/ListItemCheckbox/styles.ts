import styled, { css } from 'styled-components/native'
import { color, ColorProps, SizeProps, styleFn } from 'styled-system'

import { getColor } from 'services/theme'

export type ContainerProps = SizeProps & {
  activeBorderColor?: string
  inactiveBorderColor?: string
  selected?: boolean
}

const containerBorderColor = (props) =>
  (props.activeBorderColor || props.inactiveBorderColor) &&
  css`
    border-width: 1px;
    border-color: ${getColor(props.selected ? props.activeBorderColor : props.inactiveBorderColor)};
  `

const containerSizeCss: styleFn = ({ size: containerSize }) =>
  containerSize &&
  css`
    width: ${containerSize}px;
    height: ${containerSize}px;
    border-radius: ${containerSize / 2}px;
  `

export const Container = styled.View<ContainerProps>`
  overflow: hidden;

  ${containerBorderColor}
  ${containerSizeCss}
`

export const Content = styled.View<ColorProps>`
  flex: 1;
  align-items: center;
  justify-content: center;

  ${color}
`
