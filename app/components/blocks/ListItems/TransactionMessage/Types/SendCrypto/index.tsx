import React, { useMemo } from 'react'
import { useQuery } from '@apollo/client'
import numeral from 'numeral'

import ArrowOutgoing from 'assets/images/icons/arrowOutgoing.svg'

import transactionQuery from 'graphql/queries/transaction.graphql'

import { useScopedI18n } from 'services/i18n'
import { useTransactionValue } from 'services/wallet/value'

import Utils from 'utils'

import { Button } from 'components/blocks'
import { Column, Row } from 'components/new/ui'
import { Text } from 'components/ui'

import { Bubble } from '../../Elements'
import { CurrencyContainer, Inner, Operation } from './styles'

interface TransactionData {
  transaction: Api.Transaction
}

type Props = {
  message: Api.ChatMessage
  extended?: boolean
  incoming?: boolean
  onAction?: () => void
}

function SendCryptoMessageType({ message, extended = false, incoming = false, onAction }: Props) {
  const s = useScopedI18n('block.listItems.transactionMessage')

  const nickname = message.user ? Utils.User.getNickname(message.user) : ''

  const { data, loading } = useQuery<TransactionData>(transactionQuery, {
    variables: { id: message.transactionId },
    skip: !message.transactionId,
  })

  const coin = data?.transaction?.coin
  const amount = data?.transaction?.amount
  const transactionValue = useTransactionValue(amount, coin)

  const amountDetails = useMemo(() => {
    if (loading) return null

    return (
      <Row mb={1} mt={3} alignCenter>
        <CurrencyContainer />
        <Text color="warning" fontSize={2} ml={3} semiBold>
          {numeral(amount).format('0,0.00[0000]')}
        </Text>
      </Row>
    )
  }, [amount, loading])

  const transactionValueDetails = useMemo(() => {
    if (loading) return null

    return (
      <Text fontSize={0} numberOfLines={1}>
        ~{numeral(transactionValue).format('0,0.00')} USD
      </Text>
    )
  }, [transactionValue, loading])

  return (
    <Column width="60%">
      <Bubble incoming={incoming}>
        {incoming && extended && (
          <Column p={3}>
            <Text color="accent" fontSize={0} medium>
              {nickname}
            </Text>
          </Column>
        )}

        <Column p={1} pt={incoming && extended ? 0 : 1}>
          <Inner p={3}>
            <Row alignCenter>
              <Operation>
                <ArrowOutgoing fill="textContrast" height={6} width={6} />
              </Operation>

              <Text fontSize={0} ml={3} stretch>
                {s('phrase.send')}
              </Text>
            </Row>

            {amountDetails}
            {transactionValueDetails}

            <Button mt={3} title={s('button.details')} secondary onPress={onAction} />
          </Inner>
        </Column>
      </Bubble>
    </Column>
  )
}

export default SendCryptoMessageType
