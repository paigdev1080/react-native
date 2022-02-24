import { themeGet } from '@styled-system/theme-get'
import styled, { css } from 'styled-components/native'
import { margin, MarginProps, styleFn } from 'styled-system'

export type ContainerProps = MarginProps & {
  stretch?: boolean
}

const containerStretchCss: styleFn = ({ stretch }: ContainerProps) =>
  stretch &&
  css`
    flex: 1;
  `

export const Container = styled.View<ContainerProps>`
  border-radius: ${themeGet('space.3')}px;
  background-color: red;

  ${margin}

  ${containerStretchCss}
`
