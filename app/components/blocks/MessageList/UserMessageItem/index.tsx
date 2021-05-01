import React, { memo } from 'react'
import { DateTime } from 'luxon'

import { useApp } from 'services/app'

import Utils from 'utils'

import UserImage from 'components/blocks/UserImage'
import { Column, Row } from 'components/ui'

import { Bubble, Content, Time } from './styles'

type Props = {
  message: Api.ChatMessage
  nextMessage: Api.ChatMessage | null
}

function UserMessageItem({ message, nextMessage }: Props) {
  const { viewer } = useApp()

  const sameDate = Utils.Chat.isSameDate(message, nextMessage)
  const sameTime = Utils.Chat.isSameTime(message, nextMessage)
  const sameUser = Utils.Chat.isSameUser(message, nextMessage)
  const incoming = message.userId !== viewer?.id
  const nickname = Utils.User.getNickname(message.user)

  // const nickname = Utils.User.getNickname(message.user)

  const renderTime = () => {
    if (sameUser && sameTime) return null

    return (
      <Time fontSize={0} mt={2}>
        {DateTime.fromISO(message?.insertedAt)?.toLocaleString(DateTime.TIME_SIMPLE)}
      </Time>
    )
  }

  return (
    <Row
      mb={sameDate ? (sameUser ? 2 : 3) : 0} // eslint-disable-line no-nested-ternary
      mx={5}
      pl={incoming ? 0 : 8}
      pr={incoming ? 8 : 0}
    >
      <Column alignEnd={!incoming} alignStart={incoming} stretch>
        <Row alignEnd>
          {incoming && <UserImage label={nickname} labelColorString={nickname} mr={3} size={32} />}

          <Bubble incoming={incoming} px={3} py={4}>
            <Content fontSize={2} lineHeight={1}>
              {message.content}
            </Content>
          </Bubble>
        </Row>

        {renderTime()}
      </Column>
    </Row>
  )
}

export default memo(UserMessageItem)
