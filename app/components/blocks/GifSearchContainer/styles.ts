import styled, { css } from 'styled-components/native'
import { margin, MarginProps, padding, PaddingProps, styleFn } from 'styled-system'

export type StyledContainerProps = MarginProps &
  PaddingProps & {
    stickersPresentedWideOpened?: boolean
    screenHeight?: number
  }

const styledContainerWideOpenedCss: styleFn = ({ stickersPresentedWideOpened, screenHeight }) =>
  stickersPresentedWideOpened &&
  css`
    height: ${(screenHeight || 774) - 74}px;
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
