import React, { useMemo } from 'react'
import { pick } from '@styled-system/props'
import { MarginProps } from 'styled-system'

import { arrowIncomingIcon, arrowOutgoingIcon, transactionPendingIcon } from 'assets/images'

import { Icon } from 'components/ui'

import { Circle, CirclesContainer, ConfettiImage, Container } from './styles'

enum Type {
  SuccessOutgoing = 1,
  SuccessIncoming,
  Pending,
}

type Props = MarginProps & {
  type?: Type
}

// TODO: extract for reuse in exchange result screen
function TransactionStatusImage({ type, ...rest }: Props) {
  const iconProps = useMemo(() => {
    switch (type) {
      case Type.SuccessOutgoing:
        return { glyph: arrowOutgoingIcon, size: 25 }
      case Type.SuccessIncoming:
        return { glyph: arrowIncomingIcon, size: 25 }
      case Type.Pending:
        return { glyph: transactionPendingIcon, size: 32 }
      default:
        return undefined
    }
  }, [type])

  return (
    <Container {...pick(rest)}>
      {type !== Type.Pending && <ConfettiImage />}
      <CirclesContainer>
        <Circle color="screen.transaction.circle.0.color" size={64} />
        <Circle color="screen.transaction.circle.1.color" size={52} />
        <Circle color="screen.transaction.circle.2.color" size={40} />
        <Icon {...iconProps} />
      </CirclesContainer>
    </Container>
  )
}

TransactionStatusImage.defaultProps = {
  type: Type.SuccessOutgoing,
}

TransactionStatusImage.Type = Type

export default TransactionStatusImage
