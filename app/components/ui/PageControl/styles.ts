import styled, { css } from 'styled-components/native'
import { styleFn } from 'styled-system'

import { mapToTheme, ThemeProps } from 'services/theme'

type DotProps = ThemeProps & {
  secondary?: boolean
}

export const ITEM_SIZE = 14
export const DOT_SIZE = 6

export const Item = styled.Pressable`
  justify-content: center;
  align-items: center;
  width: ${ITEM_SIZE}px;
  height: ${ITEM_SIZE}px;
`

const dotSecondaryCss: styleFn = ({ secondary }) =>
  secondary &&
  css`
    background-color: ${mapToTheme('colors.ui.pageControl.dot.secodnary')};
  `

export const Dot = styled.View<DotProps>`
  width: ${DOT_SIZE}px;
  height: ${DOT_SIZE}px;
  border-radius: ${DOT_SIZE / 2}px;
  background-color: ${mapToTheme('colors.ui.pageControl.dot.primary')};

  ${dotSecondaryCss}
`
