import React from 'react'
import { useQuery } from '@apollo/client'
import { DateTime } from 'luxon'
import numeral from 'numeral'

import {
  doubleTickIcon,
  pencil2Icon,
  tickIcon,
  walletBitcoinIcon,
  walletEthereumIcon,
  walletUnknownIcon,
} from 'assets/images'

import requestQuery from 'graphql/queries/request.graphql'
import transactionQuery from 'graphql/queries/transaction.graphql'

import { RequestState } from 'constants/enums'
import { COIN } from 'constants/wallet'

import { useApp } from 'services/app'

import Utils from 'utils'

import UserImage from 'components/blocks/UserImage'
import { Button, Column, Icon, Row } from 'components/ui'

import {
  Amount,
  Bubble,
  OperationName,
  OperationType,
  OperationTypeIcon,
  State,
  Time,
} from './styles'

type Props = {
  message: Api.ChatMessage
  nextMessage: Api.ChatMessage | null
  showAvatar: boolean
  onAction?: () => void
}

const COIN_ICON_HASH = {
  [COIN.bitcoin]: walletBitcoinIcon,
  [COIN.ethereum]: walletEthereumIcon,
  [COIN.tron]: walletUnknownIcon,
}

const REQUEST_STATE_TEXT_HASH = {
  [RequestState.pending]: 'Pending',
  [RequestState.accepted]: 'Sent',
  [RequestState.declined]: 'Declined',
}

function TransactionItem({ message, nextMessage, showAvatar, onAction }: Props) {
  const request = message.systemKind === 'REQUEST_CRYPTO'

  const { data: tData } = useQuery(transactionQuery, {
    variables: { id: message.transactionId },
    skip: request,
  })
  const { data: rData } = useQuery(requestQuery, {
    variables: { id: message.requestCryptoId },
    skip: !request,
  })

  const { viewer } = useApp()

  const coin = tData?.transaction?.coin || rData?.request?.coin
  const amount = tData?.transaction?.amount || rData?.request?.amount
  const icon = COIN_ICON_HASH[coin] || walletUnknownIcon

  const sameDate = Utils.Chat.isSameDate(message, nextMessage)
  // const sameTime = Utils.Chat.isSameTime(message, nextMessage)
  const sameUser = Utils.Chat.isSameUser(message, nextMessage)
  const nickname = Utils.User.getNickname(message.user)
  const incoming = message.userId !== viewer?.id

  const renderState = () => {
    if (!request) return null

    const stateText = REQUEST_STATE_TEXT_HASH[rData?.request?.state] || ''

    return (
      <State fontSize={0} ml={3} medium>
        {stateText}
      </State>
    )
  }

  const renderRead = () => {
    if (incoming) return null

    if (message.read) {
      return (
        <Icon
          glyph={doubleTickIcon}
          ml={2}
          size={11}
          tintColor="chat.userMessageItem.readIndicator.tintColor"
        />
      )
    }

    return (
      <Icon
        glyph={tickIcon}
        ml={2}
        size={11}
        tintColor="chat.userMessageItem.readIndicator.tintColor"
      />
    )
  }

  const renderMeta = () => (
    <Row mt={2} alignCenter>
      <Time fontSize={0}>
        {DateTime.fromISO(message?.insertedAt)?.toLocaleString(DateTime.TIME_SIMPLE)}
      </Time>

      {message.edited && (
        <Icon
          glyph={pencil2Icon}
          ml={2}
          size={10}
          tintColor="chat.transactionItem.editedIndicator.tintColor"
        />
      )}

      {renderRead()}
    </Row>
  )

  return (
    <Row
      mb={sameDate ? (sameUser ? 2 : 3) : 0} // eslint-disable-line no-nested-ternary
      mx={5}
      pl={incoming ? 0 : 8}
      pr={incoming ? 8 : 0}
    >
      <Column alignEnd={!incoming} alignStart={incoming} stretch>
        {incoming && showAvatar && (
          <UserImage
            image={message.user?.profile?.avatar?.medium?.url}
            label={nickname}
            labelColorString={message.userId}
            mr={3}
            size={32}
          />
        )}

        <Bubble p={4}>
          <Row mb={4} alignCenter justifyBetween>
            <Row>
              <OperationType mr={3} request={request}>
                <OperationTypeIcon request={request} />
              </OperationType>

              <OperationName fontSize={0} request={request} medium>
                {request ? 'Request' : 'Send'}
              </OperationName>
            </Row>

            {renderState()}
          </Row>

          <Row mb={4} alignCenter>
            <Icon glyph={icon} mr={2} size={24} />

            <Amount coin={coin} fontSize={5} medium>
              {numeral(amount).format('0,0.00[0000]')}
            </Amount>
          </Row>

          <Button title="Details" secondary small onPress={onAction} />
        </Bubble>

        <Row>
          {incoming && showAvatar && <Row mr={3} width={32} />}
          {renderMeta()}
        </Row>
      </Column>
    </Row>
  )
}

export default TransactionItem
