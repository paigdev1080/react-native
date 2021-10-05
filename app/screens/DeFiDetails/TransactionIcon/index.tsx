import React from 'react'
import { pick } from '@styled-system/props'
import { MarginProps } from 'styled-system'

import { arrowExchangeIcon, arrowIncomingIcon, arrowOutgoingIcon } from 'assets/images'

import { CurrencyIcon, Icon } from 'components/ui'

import {
  Container,
  GlyphContainer,
  IconContainer,
  SwapCurrencyIconBottom,
  SwapCurrencyIconContainer,
  SwapCurrencyIconTop,
} from './styles'

const ARROW_ICON_SIZE = 11

type Props = MarginProps & {
  size: number
  coin: string
  type: string
}

type SwapIconCurrencyProps = {
  size: number
  coinTop: string
  coinBottom: string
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

const SwapCurrencyIcon = ({ size, coinTop, coinBottom }: SwapIconCurrencyProps) => (
  <SwapCurrencyIconContainer>
    <SwapCurrencyIconTop>
      <CurrencyIcon coin={coinTop} size={size} />
    </SwapCurrencyIconTop>
    <SwapCurrencyIconBottom>
      <CurrencyIcon coin={coinBottom} size={size} />
    </SwapCurrencyIconBottom>
  </SwapCurrencyIconContainer>
)

const SwapIcon = () => (
  <IconContainer
    backgroundColor="screen.defiDetails.indicator.swap.backgroundColor"
    borderColor="screen.defiDetails.indicator.swap.borderColor"
  >
    <Icon glyph={arrowExchangeIcon} size={ARROW_ICON_SIZE} tintColor="textContrast" />
  </IconContainer>
)

function TransactionsIcon({ type, coin, size, ...rest }: Props) {
  return (
    <Container size={size} {...pick(rest)}>
      {type === transactionType.swap && (
        <SwapCurrencyIcon coinBottom={coin} coinTop={coin} size={32} />
      )}
      {type !== transactionType.swap && <CurrencyIcon coin={coin} size={size} />}
      <GlyphContainer>
        {type === transactionType.credit && <CreditIcon />}
        {type === transactionType.debit && <DebitIcon />}
        {type === transactionType.swap && <SwapIcon />}
      </GlyphContainer>
    </Container>
  )
}

export default TransactionsIcon
