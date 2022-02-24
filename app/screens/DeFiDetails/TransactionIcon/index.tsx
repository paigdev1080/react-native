import React from 'react'
import { pick } from '@styled-system/props'
import { MarginProps } from 'styled-system'

import { arrowExchangeIcon, arrowIncomingIcon, arrowOutgoingIcon } from 'assets/images'

import { DeFiTransactionKind } from 'constants/enums'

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
  coin: string
  kind?: DeFiTransactionKind
  size: number
}

type SwapIconCurrencyProps = {
  size: number
  coinTop: string
  coinBottom: string
}

function CreditIcon() {
  return (
    <IconContainer
      backgroundColor="screen.defiDetails.indicator.credit.backgroundColor"
      borderColor="screen.defiDetails.indicator.credit.borderColor"
    >
      <Icon glyph={arrowIncomingIcon} size={ARROW_ICON_SIZE} />
    </IconContainer>
  )
}

function DebitIcon() {
  return (
    <IconContainer
      backgroundColor="screen.defiDetails.indicator.debit.backgroundColor"
      borderColor="screen.defiDetails.indicator.debit.borderColor"
    >
      <Icon glyph={arrowOutgoingIcon} size={ARROW_ICON_SIZE} />
    </IconContainer>
  )
}

function SwapCurrencyIcon({ size, coinTop, coinBottom }: SwapIconCurrencyProps) {
  return (
    <SwapCurrencyIconContainer>
      <SwapCurrencyIconTop>
        <CurrencyIcon coin={coinTop} size={size} />
      </SwapCurrencyIconTop>
      <SwapCurrencyIconBottom>
        <CurrencyIcon coin={coinBottom} size={size} />
      </SwapCurrencyIconBottom>
    </SwapCurrencyIconContainer>
  )
}

function SwapIcon() {
  return (
    <IconContainer
      backgroundColor="screen.defiDetails.indicator.swap.backgroundColor"
      borderColor="screen.defiDetails.indicator.swap.borderColor"
    >
      <Icon glyph={arrowExchangeIcon} size={ARROW_ICON_SIZE} tintColor="textContrast" />
    </IconContainer>
  )
}

// TODO: rewrite !!!
function TransactionsIcon({ coin, kind, size, ...rest }: Props) {
  return (
    <Container size={size} {...pick(rest)}>
      {kind === DeFiTransactionKind.Swap ? (
        <SwapCurrencyIcon coinBottom={coin} coinTop={coin} size={32} />
      ) : (
        <CurrencyIcon coin={coin} size={size} />
      )}
      <GlyphContainer>
        {kind === DeFiTransactionKind.Unstake && <CreditIcon />}
        {kind === DeFiTransactionKind.Stake && <DebitIcon />}
        {kind === DeFiTransactionKind.Swap && <SwapIcon />}
      </GlyphContainer>
    </Container>
  )
}

export default TransactionsIcon
