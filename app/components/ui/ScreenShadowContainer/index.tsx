import React from 'react'
import { pick } from '@styled-system/props'
import { PaddingProps } from 'styled-system'

import { BottomGradient, Container, Content, TopGradient } from './styles'

type Props = PaddingProps & { children?: Element; hideTop?: boolean }

function ScreenShadowContainer({ children, hideTop, ...rest }: Props) {
  return (
    <Container>
      {!hideTop && <TopGradient />}
      <BottomGradient />
      <Content {...pick(rest)}>{children}</Content>
    </Container>
  )
}

ScreenShadowContainer.defaultProps = {
  children: undefined,
  hideTop: false,
}

export default ScreenShadowContainer
