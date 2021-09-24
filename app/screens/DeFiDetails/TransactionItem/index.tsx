import React from 'react'

import { Column, CurrencyIcon, Row, Text } from 'components/ui'

type Props = {
  transactionType: string
}

function TransactionsItem({ transactionType }: Props) {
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

  return (
    <Row py={4} alignCenter justifyBetween>
      <Row alignCenter>
        <CurrencyIcon coin="bitcoin" mr={4} size={50} />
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
    </Row>
  )
}

export default TransactionsItem
