import React from 'react'
import { pick } from '@styled-system/props'
import { DateTime } from 'luxon'
import { MarginProps } from 'styled-system'

import { Coin } from 'constants/enums'

import { Column, Row, Text } from 'components/ui'

import TransactionsIcon from '../TransactionIcon'
import { Container } from './styles'

type Props = MarginProps & {
  transaction?: any // TODO: add typing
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

function TransactionsItem({ transaction, ...rest }: Props) {
  return (
    <Container {...pick(rest)}>
      <Row alignCenter>
        <TransactionsIcon coin={transaction?.coin} kind={transaction?.kind} mr={4} size={50} />
        <Text fontSize={16} medium>
          CAKE
        </Text>
      </Row>
      <Column alignEnd>
        <Text fontSize={16} semiBold>
          <Text color="textSuccess" fontSize={12}>
            {' '}
            CAKE
          </Text>
        </Text>

        <Text color="textDustyGrey" fontSize={14} mt={1}>
          {DateTime.fromISO(transaction?.updatedAt).toLocaleString(DateTime.DATETIME_MED)}
        </Text>
      </Column>
    </Container>
  )
}

export default TransactionsItem
