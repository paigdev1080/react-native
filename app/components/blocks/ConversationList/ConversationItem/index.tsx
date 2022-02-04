import React, { useMemo } from 'react'

import head from 'lodash/head'

import { doubleTickIcon, tickIcon } from 'assets/images'

import { ChatAttachmentKind } from 'constants/enums'
import { ChatChannelKind, ChatMessageSystemKind } from 'constants/values'

import { useApp } from 'services/app'

import Utils from 'utils'

import UserImage from 'components/blocks/UserImage'
import { Icon, Row, Text } from 'components/ui'

import { Container, Details, Message, Time } from './styles'
import UnreadCounter from './UnreadCounter'

type Props = {
  channel: Api.ChatChannel
  first: boolean
  onPress: (channel: Api.ChatChannel) => void
}

function ConversationItem({ channel, first, onPress }: Props) {
  const { viewer } = useApp()

  const lastMessageContent = useMemo(() => {
    const firstAttachment = head(channel.lastMessage?.attachments)
    switch (firstAttachment?.kind) {
      case ChatAttachmentKind.Audio:
        return '🎤 Audio'
      case ChatAttachmentKind.Image:
        return '📷 Image'
      case ChatAttachmentKind.Video:
        return '📹 Video'
      default:
        break
    }

    switch (channel.lastMessage?.systemKind) {
      case ChatMessageSystemKind.RequestCrypto:
        return '💰 Request'
      case ChatMessageSystemKind.SendCrypto:
        return '💰 Transaction'
      default:
        break
    }

    return channel.lastMessage?.content
  }, [channel])

  if (!viewer) {
    return null
  }

  const participants = Utils.Chat.getOtherParticipants(channel, viewer)
  const name = Utils.Chat.getConversationName(channel, viewer)
  const hasMessage = !!channel.lastMessage
  const unread = channel.hasUnreadMessages
  const user = head(participants)?.user
  const incoming = channel.lastMessage?.userId !== viewer?.id
  const isGroupOrChannel =
    channel.kind === ChatChannelKind.Group || channel.kind === ChatChannelKind.Broadcast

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

  const renderMeta = () => {
    if (channel.unreadCount > 0) {
      return <UnreadCounter count={channel.unreadCount} ml={3} />
    }

    if (incoming) {
      return null
    }

    if (channel.lastMessage?.read) {
      return (
        <Icon
          glyph={doubleTickIcon}
          ml={2}
          size={15}
          tintColor="chat.conversationItem.readIndicator.tintColor"
        />
      )
    }

    return (
      <Icon
        glyph={tickIcon}
        ml={2}
        size={13}
        tintColor="chat.conversationItem.readIndicator.tintColor"
      />
    )
  }

  return (
    <Container first={first} px={6} py={4} onPress={() => onPress(channel)}>
      {isGroupOrChannel ? (
        <UserImage
          image={channel.avatar?.medium?.url}
          label={name}
          labelColorString={channel.id}
          size={50}
        />
      ) : (
        <UserImage
          image={user?.profile?.avatar?.medium?.url}
          label={name}
          labelColorString={user?.id}
          size={50}
        />
      )}

      <Details hasMessage={hasMessage} ml={4}>
        <Row alignCenter justifyBetween>
          <Text fontSize={2} lineHeight={22} numberOfLines={1} semiBold stretch>
            {name}
          </Text>

          {renderTime()}
        </Row>

        {hasMessage && (
          <Row height={20} alignCenter justifyBetween>
            <Message numberOfLines={1} unread={unread} medium stretch>
              {lastMessageContent}
            </Message>
            {renderMeta()}
          </Row>
        )}
      </Details>
    </Container>
  )
}

export default ConversationItem
