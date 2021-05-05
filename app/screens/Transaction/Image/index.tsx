import React from 'react'
import { pick } from '@styled-system/props'
import { MarginProps } from 'styled-system'

import { arrowOutgoingIcon } from 'assets/images'

import { Icon } from 'components/ui'

import { Circle, CirclesContainer, ConfettiImage, Container } from './styles'

type Props = MarginProps

// TODO: extract for reuse in exchange result screen
function TransactionScreenImage({ ...rest }: Props) {
  return (
    <Container {...pick(rest)}>
      <ConfettiImage mb="5px" />
      <CirclesContainer>
        <Circle color="screen.transaction.circle.0.color" size={64} />
        <Circle color="screen.transaction.circle.1.color" size={52} />
        <Circle color="screen.transaction.circle.2.color" size={40} />
        <Icon glyph={arrowOutgoingIcon} size={25} />
      </CirclesContainer>
    </Container>
  )
}

export default TransactionScreenImage
