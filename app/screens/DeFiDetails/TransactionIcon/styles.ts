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

const SWAP_ICON_CONTAINER_SIZE = 50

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

export const SwapCurrencyIconContainer = styled.View`
  height: ${SWAP_ICON_CONTAINER_SIZE};
  position: relative;
`

// Will be removed, it's just to show the icon is implemented properly
export const SwapCurrencyIconTop = styled.View`
  position: absolute;
  top: 0;
  left: 0;
  border: 1px solid blue;
  border-radius: 20px;
`

// Will be removed, it's just to show the icon is implemented properly
export const SwapCurrencyIconBottom = styled.View`
  position: absolute;
  bottom: 0;
  right: 0;
  border: 1px solid red;
  border-radius: 20px;
`
