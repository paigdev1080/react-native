import { themeGet } from '@styled-system/theme-get'
import styled, { css } from 'styled-components/native'
import { margin, styleFn } from 'styled-system'

import { confettiImage } from 'assets/images'

import { Image } from 'components/ui'

export const CIRCLES_CONTAINER_SIZE = 64

export const Container = styled.View`
  align-items: center;

  ${margin}
`

export const ConfettiImage = styled(Image).attrs({
  source: confettiImage,
  width: 149,
  height: 91,
})`
  ${margin}
`

export const CirclesContainer = styled.View`
  position: absolute;
  align-items: center;
  justify-content: center;
  width: ${CIRCLES_CONTAINER_SIZE}px;
  height: ${CIRCLES_CONTAINER_SIZE}px;
  bottom: 0;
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
