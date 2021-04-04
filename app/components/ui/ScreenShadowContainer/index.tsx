import React from 'react'
import { pick } from '@styled-system/props'
import { PaddingProps } from 'styled-system'

import { BottomGradient, Container, Content, TopGradient } from './styles'

type Props = PaddingProps & { children?: Element }

function ScreenShadowContainer({ children, ...rest }: Props) {
  return (
    <Container>
      <TopGradient />
      <BottomGradient />
      <Content {...pick(rest)}>{children}</Content>
    </Container>
  )
}

ScreenShadowContainer.defaultProps = {
  children: undefined,
}

export default ScreenShadowContainer
