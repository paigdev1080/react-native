import React from 'react'
import { pick } from '@styled-system/props'
import { MarginProps } from 'styled-system'

import { CurrencyIcon, Row } from 'components/ui'

import { FirstCoinContainer, SecondCoinContainer } from './styles'

type Props = MarginProps & {
  firstCoin: string
  secondCoin: string
}

function SwapDetailIcon({ firstCoin, secondCoin, ...rest }: Props) {
  return (
    <Row {...pick(rest)}>
      <FirstCoinContainer>
        <CurrencyIcon coin={firstCoin} size={22} />
      </FirstCoinContainer>

      <SecondCoinContainer>
        <CurrencyIcon coin={secondCoin} size={22} />
      </SecondCoinContainer>
    </Row>
  )
}

export default SwapDetailIcon
