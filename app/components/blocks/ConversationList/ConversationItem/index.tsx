import React, { useCallback } from 'react'

import { useApp } from 'services/app'

import Utils from 'utils'

import UserImage from 'components/blocks/UserImage'
import { Row, Text } from 'components/ui'

import { Container, Details, Message, Time } from './styles'
import UnreadCounter from './UnreadCounter'

type Props = {
  channel: Api.ChatChannel
  first: boolean
  onPress: (channel: Api.ChatChannel) => void
}

function ConversationItem({ channel, first, onPress }: Props) {
  const { viewer } = useApp()

  const handlePress = useCallback(() => {
    onPress(channel)
  }, [channel, onPress])

  if (!viewer) {
    return null
  }

  const participants = Utils.Chat.getOtherParticipants(channel, viewer)
  const name = Utils.Chat.getParticipantsName(participants)
  const hasMessage = !!channel.lastMessage
  const unread = channel.hasUnreadMessages

  const renderTime = () => {
    if (hasMessage) {
      return (
        <Time fontSize={0} ml={3} unread={unread}>
          {Utils.Chat.getRelativeTime(channel.lastMessage as Api.ChatMessage)}
        </Time>
      )
    }

    return null
  }

  const renderUnreadCounter = () => {
    if (channel.unreadCount > 0) {
      return <UnreadCounter count={channel.unreadCount} ml={3} />
    }

    return null
  }

  return (
    <Container first={first} px={5} py={4} onPress={handlePress}>
      <UserImage label={name} labelColorString={name} size={50} />

      <Details hasMessage={hasMessage} ml={4}>
        <Row alignCenter justifyBetween>
          <Text fontSize={3} lineHeight={22} numberOfLines={1} semiBold stretch>
            {name}
          </Text>

          {renderTime()}
        </Row>

        {hasMessage && (
          <Row height="20px" alignCenter justifyBetween>
            <Message numberOfLines={1} unread={unread} medium stretch>
              {channel.lastMessage?.content}
            </Message>

            {renderUnreadCounter()}
          </Row>
        )}
      </Details>
    </Container>
  )
}

export default ConversationItem
