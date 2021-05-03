import React from 'react'
import { WidthProps } from 'styled-system'

import { Text } from 'components/ui'

import { Container } from './styles'

type Props = WidthProps & {
  transaction: Api.Transaction
  onPress?: (transaction: Api.Transaction) => void
}

function TransactionListItem({ transaction, onPress }: Props) {
  return (
    <Container onPress={() => onPress?.(transaction)}>
      <Text color="textContrast" numberOfLines={5} medium>
        From: {transaction.fromUserId}
        {'\n'}To: {transaction.toUserId}
        {'\n'}Amount: {transaction.amount}
        {'\n'}Coin: {transaction.coin}
        {'\n'}Hash: {transaction.hash}
      </Text>
    </Container>
  )
}

TransactionListItem.defaultProps = {
  onPress: undefined,
}

export default TransactionListItem
