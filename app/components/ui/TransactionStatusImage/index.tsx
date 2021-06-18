import React, { useMemo } from 'react'
import { pick } from '@styled-system/props'
import { MarginProps } from 'styled-system'

import {
  arrowIncomingIcon,
  arrowOutgoingIcon,
  crossMediumIcon,
  transactionPendingIcon,
} from 'assets/images'

import { OverlayCircles } from 'components/ui'

import { ConfettiImage, Container } from './styles'

enum Type {
  SuccessOutgoing = 1,
  SuccessIncoming,
  Pending,
  Declined,
}

type Props = MarginProps & {
  big?: boolean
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
      <OverlayCircles bottom={0} iconProps={iconProps} small />
    </Container>
  )
}

TransactionStatusImage.defaultProps = {
  type: Type.SuccessOutgoing,
}

TransactionStatusImage.Type = Type

export default TransactionStatusImage
