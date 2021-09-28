import React from 'react'
import { pick } from '@styled-system/props'
import { MarginProps } from 'styled-system'

import { arrowIncomingIcon, arrowOutgoingIcon } from 'assets/images'

import { CurrencyIcon, Icon } from 'components/ui'

import { Container, GlyphContainer, IconContainer } from './styles'

const ARROW_ICON_SIZE = 11

type Props = MarginProps & {
  size: number
  coin: string
  type: string
}

const transactionType = {
  credit: 'credit',
  debit: 'debit',
  swap: 'swap',
}

const CreditIcon = () => (
  <IconContainer
    backgroundColor="screen.defiDetails.indicator.credit.backgroundColor"
    borderColor="screen.defiDetails.indicator.credit.borderColor"
  >
    <Icon glyph={arrowIncomingIcon} size={ARROW_ICON_SIZE} />
  </IconContainer>
)

const DebitIcon = () => (
  <IconContainer
    backgroundColor="screen.defiDetails.indicator.debit.backgroundColor"
    borderColor="screen.defiDetails.indicator.debit.borderColor"
  >
    <Icon glyph={arrowOutgoingIcon} size={ARROW_ICON_SIZE} />
  </IconContainer>
)

// TODO: Export swap icon from Figma
const SwapIcon = () => (
  <IconContainer
    backgroundColor="screen.defiDetails.indicator.swap.backgroundColor"
    borderColor="screen.defiDetails.indicator.swap.borderColor"
  >
    {/* <Icon glyph={arrowOutgoingIcon} size={ARROW_ICON_SIZE} /> */}
  </IconContainer>
)

function TransactionsIcon({ type, coin, size, ...rest }: Props) {
  return (
    <Container size={size} {...pick(rest)}>
      <CurrencyIcon coin={coin} size={size} />
      <GlyphContainer>
        {type === transactionType.credit && <CreditIcon />}
        {type === transactionType.debit && <DebitIcon />}
        {type === transactionType.swap && <SwapIcon />}
      </GlyphContainer>
    </Container>
  )
}

export default TransactionsIcon
