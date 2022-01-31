import React from 'react'

import { StyledContainer } from './styles'

type Props = {
  children: JSX.Element
  stickersPresentedWideOpened?: boolean
  screenHeight?: number
}

function GifSearchContainer({ children, screenHeight, stickersPresentedWideOpened }: Props) {
  return (
    <StyledContainer
      screenHeight={screenHeight}
      stickersPresentedWideOpened={stickersPresentedWideOpened}
    >
      {children}
    </StyledContainer>
  )
}

export default GifSearchContainer
