import React from 'react'
import { DateTime } from 'luxon'

import { doubleTickIcon, tickIcon } from 'assets/images'

import { ChatMessageSystemKind } from 'constants/values'

import { useScopedI18n } from 'services/i18n'

import Utils from 'utils'

import UserImage from 'components/blocks/UserImage'
import { Column, Icon, Row } from 'components/ui'

import { Bubble, Content, Time } from './styles'

type Props = {
  message: Api.ChatMessage
  nextMessage: Api.ChatMessage | null
  showAvatar: boolean
  viewer?: Api.Viewer
}

function ParticipantItem({ message, nextMessage, showAvatar, viewer }: Props) {
  const s = useScopedI18n('block.messageList')
  const joined = message.systemKind === ChatMessageSystemKind.ParticipantJoined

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
        {DateTime.fromISO(message?.createdAt)?.toLocaleString(DateTime.TIME_SIMPLE)}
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
