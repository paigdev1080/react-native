import React, { ReactChildren } from 'react'

import { StyledContainer } from './styles'

type GifSearchContainerProps = {
  children: ReactChildren
  stickersPresentedWideOpened?: boolean
  screenHeight?: number
}

function GifSearchContainer({
  children,
  screenHeight,
  stickersPresentedWideOpened,
}: GifSearchContainerProps) {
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
