import { themeGet } from '@styled-system/theme-get'
import styled, { css } from 'styled-components/native'
import { margin, MarginProps, styleFn } from 'styled-system'

export type ContainerProps = MarginProps & {
  selected?: boolean
}

const CONTAINER_SIZE = 16
export const DOT_SIZE = 10

const containerSelectedCss: styleFn = ({ selected }: ContainerProps) =>
  selected &&
  css`
    border-color: ${themeGet('colors.accent')};
  `

export const Container = styled.View<ContainerProps>`
  align-items: center;
  justify-content: center;
  width: ${CONTAINER_SIZE}px;
  height: ${CONTAINER_SIZE}px;
  border-radius: ${CONTAINER_SIZE / 2}px;
  border-width: 1px;
  border-color: ${themeGet('colors.dividerSecondary')};

  ${margin}
  ${containerSelectedCss}
`
