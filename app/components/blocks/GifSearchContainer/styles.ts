import styled, { css } from 'styled-components/native'
import { margin, MarginProps, padding, PaddingProps, styleFn } from 'styled-system'

export type StyledContainerProps = MarginProps &
  PaddingProps & {
    stickersPresentedWideOpened?: boolean
    windowHeight?: number
  }

const styledContainerWideOpenedCss: styleFn = ({ stickersPresentedWideOpened, windowHeight }) =>
  stickersPresentedWideOpened &&
  css`
    height: ${(windowHeight || 835) - 135}px;
  `

const styledContainerLittleOpenedCss: styleFn = ({ stickersPresentedWideOpened }) =>
  !stickersPresentedWideOpened &&
  css`
    height: 350px;
  `

export const StyledContainer = styled.View<StyledContainerProps>`
  ${margin}
  ${padding}
  ${styledContainerWideOpenedCss}
  ${styledContainerLittleOpenedCss}
`
