import React, { useMemo } from 'react'
import { pick } from '@styled-system/props'
import { MarginProps } from 'styled-system'

import {
  arrowIncomingIcon,
  arrowOutgoingIcon,
  crossMediumIcon,
  transactionPendingIcon,
} from 'assets/images'

import { Icon } from 'components/ui'

import { Circle, CirclesContainer, ConfettiImage, Container } from './styles'

enum Type {
  SuccessOutgoing = 1,
  SuccessIncoming,
  Pending,
  Declined,
}

type Props = MarginProps & {
  type?: Type
}

function TransactionStatusImage({ type, ...rest }: Props) {
  const iconProps = useMemo(() => {
    switch (type) {
      case Type.SuccessOutgoing:
        return { glyph: arrowOutgoingIcon, size: 25 }
      case Type.SuccessIncoming:
        return { glyph: arrowIncomingIcon, size: 25 }
      case Type.Pending:
        return { glyph: transactionPendingIcon, size: 32 }
      case Type.Declined:
        return { glyph: crossMediumIcon, size: 20, tintColor: 'background' }
      default:
        return undefined
    }
  }, [type])
  const confettiHidden = type === Type.Pending || type === Type.Declined

  return (
    <Container {...pick(rest)}>
      {!confettiHidden && <ConfettiImage />}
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
