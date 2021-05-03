import React, { useMemo } from 'react'
import { PixelRatio } from 'react-native'
import { DateTime } from 'luxon'
import numeral from 'numeral'
import { WidthProps } from 'styled-system'

import { COIN_SYMBOLS } from 'constants/values'

import { useApp } from 'services/app'

import Utils from 'utils'

import { UserImage } from 'components/blocks'
import { Column, Row, Text } from 'components/ui'

import { Container } from './styles'

type Props = WidthProps & {
  transaction: Api.Transaction
  onPress?: (transaction: Api.Transaction) => void
}

enum TransactionDirection {
  incoming = 'incoming',
  outgoing = 'outgoing',
}

const SYMBOL_PADDING_BOTTOM = `${PixelRatio.roundToNearestPixel(1.5)}px`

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
  const directionColor = direction === TransactionDirection.incoming ? 'textSuccess' : 'textDanger'

  return (
    <Container onPress={() => onPress?.(transaction)}>
      <UserImage image={user?.profile?.avatar?.small?.url} label={nickname} size={50} />
      <Column ml={4} stretch>
        <Text fontSize={2} numberOfLines={1} medium>
          {nickname}
        </Text>
        <Text color="textSecondary" ellipsizeMode="middle" mt={1} numberOfLines={1}>
          {transaction.hash}
        </Text>
      </Column>
      <Column ml={3} alignEnd justifyCenter noShrink>
        <Row alignEnd>
          <Text color={directionColor} fontSize={2} semiBold>
            {direction === TransactionDirection.outgoing ? '-' : '+'}
            {numeral(transaction.amount).format('0,0.00[00000000]')}
          </Text>
          <Text
            color={directionColor}
            fontSize={0}
            ml={1}
            numberOfLines={1}
            pb={SYMBOL_PADDING_BOTTOM}
          >
            {COIN_SYMBOLS[transaction.coin]}
          </Text>
        </Row>
        <Text color="textSecondary" mt={1} numberOfLines={1}>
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
