import { themeGet } from '@styled-system/theme-get'
import styled, { css } from 'styled-components/native'
import {
  BackgroundColorProps,
  BorderColorProps,
  margin,
  MarginProps,
  size,
  SizeProps,
  styleFn,
} from 'styled-system'

import { getSpace } from 'services/theme'

const ICON_CONTAINER_SIZE = 14

type ContainerProps = MarginProps & SizeProps
type IconContainerProps = BackgroundColorProps & BorderColorProps

const backgroundColor: styleFn = ({ backgroundColor: color }) =>
  color &&
  css`
    background-color: ${themeGet(color)};
  `

const borderColor: styleFn = ({ borderColor: color }) =>
  color &&
  css`
    border-color: ${themeGet(color)};
  `

export const Container = styled.View<ContainerProps>`
  position: relative;

  ${size}
  ${margin}
`

export const GlyphContainer = styled.View`
  position: absolute;
  right: 0;
  bottom: 0;
`

export const IconContainer = styled.View<IconContainerProps>`
  align-items: center;
  justify-content: center;
  width: ${ICON_CONTAINER_SIZE}px;
  height: ${ICON_CONTAINER_SIZE}px;
  border: solid 2px transparent;
  border-radius: ${getSpace(2)}px;

  ${backgroundColor}
  ${borderColor}
`
