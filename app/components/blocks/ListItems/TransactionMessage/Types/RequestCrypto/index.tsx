import React, { useMemo } from 'react'
import { useQuery } from '@apollo/client'
import numeral from 'numeral'

import ArrowIncoming from 'assets/images/icons/arrowIncoming.svg'

import requestQuery from 'graphql/queries/request.graphql'

import { RequestState } from 'constants/values'

import t, { useScopedI18n } from 'services/i18n'
import { useTransactionValue } from 'services/wallet/value'

import Utils from 'utils'

import { Button } from 'components/blocks'
import { Column, Row } from 'components/new/ui'
import { Text } from 'components/ui'

import { Bubble } from '../../Elements'
import { CurrencyContainer, Inner, Operation } from './styles'

interface RequestData {
  request: Api.Request
}

type Props = {
  message: Api.ChatMessage
  extended?: boolean
  incoming?: boolean
  onAction?: () => void
}

function RequestCryptoMessageType({
  message,
  extended = false,
  incoming = false,
  onAction,
}: Props) {
  const s = useScopedI18n('block.listItems.transactionMessage')

  const nickname = message.user ? Utils.User.getNickname(message.user) : ''

  const { data, loading } = useQuery<RequestData>(requestQuery, {
    variables: { id: message.requestCryptoId },
    skip: !message.requestCryptoId,
  })

  const coin = data?.request?.coin
  const amount = data?.request?.amount
  const transactionValue = useTransactionValue(amount, coin)

  const requestState = useMemo(() => {
    if (loading) return null

    let text = ''
    switch (data?.request?.state) {
      case RequestState.Pending:
        text = t('data.requestState.pending')
        break
      case RequestState.Accepted:
        text = t('data.requestState.accepted')
        break
      case RequestState.Declined:
        text = t('data.requestState.declined')
        break
      default:
        break
    }

    return (
      <Text color="textClue" fontSize={0} ml={3} numberOfLines={1} shrink>
        {text}
      </Text>
    )
  }, [loading, data?.request?.state])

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
                <ArrowIncoming fill="textContrast" height={6} width={6} />
              </Operation>

              <Text fontSize={0} ml={3} stretch>
                {s('phrase.request')}
              </Text>

              {requestState}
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

export default RequestCryptoMessageType
