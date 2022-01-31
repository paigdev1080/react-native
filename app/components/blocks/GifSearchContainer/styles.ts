import styled, { css } from 'styled-components/native'
import { styleFn } from 'styled-system'

export type StyledContainerProps = {
  stickersPresentedWideOpened?: boolean
  screenHeight?: number
}

const styledContainerWideOpenedCss: styleFn = ({
  stickersPresentedWideOpened,
  screenHeight,
}: StyledContainerProps) =>
  stickersPresentedWideOpened &&
  css`
    height: ${(screenHeight || 774) - 74}px;
  `

const styledContainerLittleOpenedCss: styleFn = ({
  stickersPresentedWideOpened,
}: StyledContainerProps) =>
  !stickersPresentedWideOpened &&
  css`
    height: 350px;
  `

export const StyledContainer = styled.View<StyledContainerProps>`
  ${styledContainerWideOpenedCss}
  ${styledContainerLittleOpenedCss}
`
