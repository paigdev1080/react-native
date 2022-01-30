import React, { ReactChildren, useCallback, useState } from 'react'
import { Dimensions } from 'react-native'

import { StyledContainer } from './styles'

type GifSearchContainerProps = {
  children: ReactChildren
  stickersPresentedWideOpened?: boolean
}

function GifSearchContainer({ children, stickersPresentedWideOpened }: GifSearchContainerProps) {
  const [windowHeight, setWindowHeight] = useState<number | undefined>(undefined)

  const onLayout = useCallback((event) => {
    event.target.measure(() => {
      const wHeight = Dimensions.get('window').height
      setWindowHeight(wHeight)
    })
  }, [])

  return (
    <StyledContainer
      stickersPresentedWideOpened={stickersPresentedWideOpened}
      windowHeight={windowHeight}
      onLayout={onLayout}
    >
      {children}
    </StyledContainer>
  )
}

export default GifSearchContainer
