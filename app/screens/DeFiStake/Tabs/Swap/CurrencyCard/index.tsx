import React from 'react'

import { COIN_SYMBOLS } from 'constants/values'

import { Column, CurrencyIcon, Text } from 'components/ui'

import { Container } from './styles'

type Props = {
  coin: string
}

function CurrencyCard({ coin, ...rest }: Props) {
  return (
    <Container px={8} py={3}>
      <Column>
        <CurrencyIcon coin={coin} size={38} />
        <Column my={2} />
        <Text alignCenter semiBold>
          {COIN_SYMBOLS[coin]}
        </Text>
      </Column>
    </Container>
  )
}

export default CurrencyCard
