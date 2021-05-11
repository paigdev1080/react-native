import { themeGet } from '@styled-system/theme-get'
import styled, { css } from 'styled-components/native'
import { margin, styleFn } from 'styled-system'

import { confettiImage } from 'assets/images'

import { Image } from 'components/ui'

const CONTAINER_EXTRA_HEIGHT = 5
const IMAGE_WIDTH = 149
const IMAGE_HEIGHT = 91
export const CIRCLES_CONTAINER_SIZE = 64

export const Container = styled.View`
  align-items: center;
  width: ${IMAGE_WIDTH}px;
  height: ${IMAGE_HEIGHT + CONTAINER_EXTRA_HEIGHT}px;

  ${margin}
`

export const ConfettiImage = styled(Image).attrs({
  source: confettiImage,
  width: IMAGE_WIDTH,
  height: IMAGE_HEIGHT,
})``

export const CirclesContainer = styled.View`
  position: absolute;
  align-items: center;
  justify-content: center;
  width: ${CIRCLES_CONTAINER_SIZE}px;
  height: ${CIRCLES_CONTAINER_SIZE}px;
  bottom: 0;

  ${margin}
`

type CircleProps = {
  color?: string
  size?: number
}

const circleColorCss: styleFn = ({ color }) => css`
  background-color: ${themeGet(color)};
`

const circleSizeCss: styleFn = ({ size }) =>
  size &&
  css`
    width: ${size}px;
    height: ${size}px;
    border-radius: ${size}px;
  `

export const Circle = styled.View<CircleProps>`
  position: absolute;
  background-color: green;

  ${circleColorCss}
  ${circleSizeCss}
`
