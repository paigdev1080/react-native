import React from 'react'
import { DateTime } from 'luxon'

import { doubleTickIcon, tickIcon } from 'assets/images'

import { useApp } from 'services/app'
import { useScopedI18n } from 'services/i18n'

import Utils from 'utils'

import UserImage from 'components/blocks/UserImage'
import { Column, Icon, Row } from 'components/ui'

import { Bubble, Content, Time } from './styles'

type Props = {
  message: Api.ChatMessage
  nextMessage: Api.ChatMessage | null
  showAvatar: boolean
}

function ParticipantItem({ message, nextMessage, showAvatar }: Props) {
  const { viewer } = useApp()
  const s = useScopedI18n('block.messageList')
  const joined = message.systemKind === 'PARTICIPANT_JOINED'

  const sameDate = Utils.Chat.isSameDate(message, nextMessage)
  const sameUser = Utils.Chat.isSameUser(message, nextMessage)
  const incoming = message.userId !== viewer?.id
  const nickname = Utils.User.getNickname(message.user)

  const renderRead = () => {
    if (incoming) return null

    if (message.read) {
      return (
        <Icon
          glyph={doubleTickIcon}
          ml={2}
          size={13}
          tintColor="chat.participantItem.readIndicator.tintColor"
        />
      )
    }

    return (
      <Icon
        glyph={tickIcon}
        ml={2}
        size={11}
        tintColor="chat.participantItem.readIndicator.tintColor"
      />
    )
  }

  const renderMeta = () => (
    <Row mt={2} alignCenter>
      <Time fontSize={0}>
        {DateTime.fromISO(message?.insertedAt)?.toLocaleString(DateTime.TIME_SIMPLE)}
      </Time>

      {renderRead()}
    </Row>
  )

  return (
    <Row
      mb={sameDate ? (sameUser ? 2 : 3) : 3} // eslint-disable-line no-nested-ternary
      mx={5}
      pl={incoming ? 0 : 8}
      pr={incoming ? 8 : 0}
    >
      <Column alignEnd={!incoming} alignStart={incoming} stretch>
        <Row alignEnd>
          {incoming && showAvatar && (
            <UserImage
              image={message.user?.profile?.avatar?.medium?.url}
              label={nickname}
              labelColorString={message.userId}
              mr={3}
              size={32}
            />
          )}

          <Bubble incoming={incoming} px={3} py={4}>
            <Content fontSize={2} lineHeight={1}>
              {joined
                ? s('participantItem.phrase.participantJoined', { nickname })
                : s('participantItem.phrase.participantLeft', { nickname })}
            </Content>
          </Bubble>
        </Row>

        <Row>
          {incoming && showAvatar && <Row mr={3} width={32} />}
          {renderMeta()}
        </Row>
      </Column>
    </Row>
  )
}

export default ParticipantItem

// import React, { memo } from 'react'
// import { useQuery } from '@apollo/client'
// import { DateTime } from 'luxon'
// import numeral from 'numeral'

// import { doubleTickIcon, pencil2Icon, tickIcon } from 'assets/images'

// import requestQuery from 'graphql/queries/request.graphql'
// import transactionQuery from 'graphql/queries/transaction.graphql'

// import { RequestState } from 'constants/enums'

// import { useApp } from 'services/app'
// import { useTransactionValue } from 'services/wallet/value'

// import Utils from 'utils'

// import UserImage from 'components/blocks/UserImage'
// import { Button, Column, CurrencyIcon, Icon, Row, Text } from 'components/ui'

// import {
//   Amount,
//   Bubble,
//   OperationName,
//   OperationType,
//   OperationTypeIcon,
//   State,
//   Time,
// } from './styles'

// const REQUEST_STATE_TEXT_HASH = {
//   [RequestState.pending]: 'Pending',
//   [RequestState.accepted]: 'Sent',
//   [RequestState.declined]: 'Declined',
// }

// function TransactionItem({ message, nextMessage, showAvatar, onAction }: Props) {
//   const request = message.systemKind === 'REQUEST_CRYPTO'

//   const { data: tData } = useQuery(transactionQuery, {
//     variables: { id: message.transactionId },
//     skip: request,
//   })
//   const { data: rData } = useQuery(requestQuery, {
//     variables: { id: message.requestCryptoId },
//     skip: !request,
//   })

//   const { viewer } = useApp()

//   const coin = tData?.transaction?.coin || rData?.request?.coin
//   const amount = tData?.transaction?.amount || rData?.request?.amount
//   const transactionValue = useTransactionValue(amount, coin)

//   const sameDate = Utils.Chat.isSameDate(message, nextMessage)
//   // const sameTime = Utils.Chat.isSameTime(message, nextMessage)
//   const sameUser = Utils.Chat.isSameUser(message, nextMessage)
//   const nickname = Utils.User.getNickname(message.user)
//   const incoming = message.userId !== viewer?.id

//   const renderState = () => {
//     if (!request) return null

//     const stateText = REQUEST_STATE_TEXT_HASH[rData?.request?.state] || ''

//     return (
//       <State fontSize={0} ml={3} medium>
//         {stateText}
//       </State>
//     )
//   }

//   const renderRead = () => {
//     if (incoming) return null

//     if (message.read) {
//       return (
//         <Icon
//           glyph={doubleTickIcon}
//           ml={2}
//           size={13}
//           tintColor="chat.userMessageItem.readIndicator.tintColor"
//         />
//       )
//     }

//     return (
//       <Icon
//         glyph={tickIcon}
//         ml={2}
//         size={11}
//         tintColor="chat.userMessageItem.readIndicator.tintColor"
//       />
//     )
//   }

//   const renderMeta = () => (
//     <Row mt={2} alignCenter>
//       <Time fontSize={0}>
//         {DateTime.fromISO(message?.insertedAt)?.toLocaleString(DateTime.TIME_SIMPLE)}
//       </Time>

//       {message.edited && (
//         <Icon
//           glyph={pencil2Icon}
//           ml={2}
//           size={10}
//           tintColor="chat.transactionItem.editedIndicator.tintColor"
//         />
//       )}

//       {renderRead()}
//     </Row>
//   )

//   return (
//     <Row
//       mb={sameDate ? (sameUser ? 2 : 3) : 0} // eslint-disable-line no-nested-ternary
//       mx={5}
//       pl={incoming ? 0 : 8}
//       pr={incoming ? 8 : 0}
//     >
//       <Column alignEnd={!incoming} alignStart={incoming} stretch>
//         {incoming && showAvatar && (
//           <UserImage
//             image={message.user?.profile?.avatar?.medium?.url}
//             label={nickname}
//             labelColorString={message.userId}
//             mr={3}
//             size={32}
//           />
//         )}

//         <Bubble p={4}>
//           <Row mb={4} alignCenter justifyBetween>
//             <Row>
//               <OperationType mr={3} request={request}>
//                 <OperationTypeIcon request={request} />
//               </OperationType>

//               <OperationName fontSize={0} request={request} medium>
//                 {request ? 'Request' : 'Send'}
//               </OperationName>
//             </Row>

//             {renderState()}
//           </Row>

//           <Row mb={2} alignCenter>
//             <CurrencyIcon coin={coin} size={24} />
//             <Amount coin={coin} fontSize={5} ml={1} medium>
//               {numeral(amount).format('0,0.00[0000]')}
//             </Amount>
//           </Row>

//           <Text mb={4} numberOfLines={1}>
//             ~{numeral(transactionValue).format('0,0.00')} USD
//           </Text>

//           <Button title="Details" secondary small onPress={onAction} />
//         </Bubble>

//         <Row>
//           {incoming && showAvatar && <Row mr={3} width={32} />}
//           {renderMeta()}
//         </Row>
//       </Column>
//     </Row>
//   )
// }

// export default memo(TransactionItem)
