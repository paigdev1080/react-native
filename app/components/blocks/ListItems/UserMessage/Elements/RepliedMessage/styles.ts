import { themeGet } from '@styled-system/theme-get'
import styled, { css } from 'styled-components/native'
import { styleFn } from 'styled-system'

type VerticalLineProps = {
  incoming?: boolean
}

const verticalLineCss: styleFn = ({ incoming }: VerticalLineProps) =>
  incoming &&
  css`
    background-color: ${themeGet('colors.accent')};
  `

export const VerticalLine = styled.View<VerticalLineProps>`
  position: absolute;
  width: 2px;
  left: 0;
  top: 0;
  bottom: 0;
  background-color: ${themeGet('colors.textContrast')};
  border-radius: ${themeGet('space.1')}px;

  ${verticalLineCss}
`
