import { themeGet } from '@styled-system/theme-get'
import styled, { css } from 'styled-components/native'
import { bottom, margin, styleFn, top } from 'styled-system'

const CONTAINER_SIZE = 64

export const Container = styled.View`
  position: absolute;
  align-items: center;
  justify-content: center;
  width: ${CONTAINER_SIZE}px;
  height: ${CONTAINER_SIZE}px;

  ${top}
  ${bottom}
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
