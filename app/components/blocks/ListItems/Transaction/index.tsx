import React, { useMemo } from 'react'
import { DateTime } from 'luxon'
import { WidthProps } from 'styled-system'

import { COIN_SYMBOLS } from 'constants/values'

import { useApp } from 'services/app'

import Utils from 'utils'

import { UserImage } from 'components/blocks'
import { Column, Text } from 'components/ui'

import { Container } from './styles'

type Props = WidthProps & {
  transaction: Api.Transaction
  onPress?: (transaction: Api.Transaction) => void
}

enum TransactionDirection {
  incoming = 'incoming',
  outgoing = 'outgoing',
}

function TransactionListItem({ transaction, onPress }: Props) {
  const { viewer } = useApp()

  const { user, direction } = useMemo(
    () =>
      transaction.fromUserId === viewer?.id
        ? {
            user: transaction.toUser,
            direction: TransactionDirection.outgoing,
          }
        : {
            user: transaction.fromUser,
            direction: TransactionDirection.incoming,
          },
    [viewer, transaction],
  )

  const nickname = Utils.User.getNickname(user)

  return (
    <Container onPress={() => onPress?.(transaction)}>
      <UserImage image={user?.profile?.avatar?.small?.url} label={nickname} size={50} />
      <Column ml={3} stretch>
        <Text fontSize={2} medium>
          {nickname}
        </Text>
        <Text color="textSecondary" ellipsizeMode="middle" numberOfLines={1}>
          {transaction.hash}
        </Text>
      </Column>
      <Column ml={4} alignEnd justifyCenter noShrink>
        <Text
          color={direction === TransactionDirection.incoming ? 'textSuccess' : 'textDanger'}
          fontSize={2}
          medium
        >
          {direction === TransactionDirection.outgoing ? '-' : '+'} {transaction.amount}{' '}
          {COIN_SYMBOLS[transaction.coin]}
        </Text>
        <Text color="textSecondary">
          {DateTime.fromISO(transaction.createdAt).toLocaleString(DateTime.DATETIME_SHORT)}
        </Text>
      </Column>
    </Container>
  )
}

TransactionListItem.defaultProps = {
  onPress: undefined,
}

export default TransactionListItem
