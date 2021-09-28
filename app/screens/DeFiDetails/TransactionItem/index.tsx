import React from 'react'
import { pick } from '@styled-system/props'
import { MarginProps } from 'styled-system'

import { Column, Row, Text } from 'components/ui'

import TransactionsIcon from '../TransactionIcon'
import { Container } from './styles'

type Props = MarginProps & {
  transactionType: string
}

const transactionTypeData = {
  credit: {
    color: 'textSuccess',
    symbol: '+',
    image: '',
  },
  debit: {
    color: 'textDanger',
    symbol: '-',
    image: '',
  },
  swap: {
    color: 'textSuccess',
    symbol: '+',
    image: '',
  },
}

function TransactionsItem({ transactionType, ...rest }: Props) {
  return (
    <Container {...pick(rest)}>
      <Row alignCenter>
        <TransactionsIcon coin="bitcoin" mr={4} size={50} type={transactionType} />
        <Text fontSize={16} medium>
          CAKE
        </Text>
      </Row>
      <Column alignEnd>
        <Text color={transactionTypeData[transactionType].color} fontSize={16} semiBold>
          {transactionTypeData[transactionType].symbol}0.125
          <Text color={transactionTypeData[transactionType].color} fontSize={12}>
            {' '}
            CAKE
          </Text>
        </Text>

        <Text color="textDustyGrey" fontSize={14} mt={1}>
          12:50 12/12/2020
        </Text>
      </Column>
    </Container>
  )
}

export default TransactionsItem
