import React, { memo, useMemo } from 'react'
import { pick } from '@styled-system/props'

import head from 'lodash/head'

import DoubleTickIcon from 'assets/images/doubleTick.svg'
import TickIcon from 'assets/images/tick.svg'

import { ChatAttachmentKind } from 'constants/enums'
import { ChatChannelKind, ChatMessageSystemKind } from 'constants/values'

import { useApp } from 'services/app'
import { arePropsEqual } from 'services/data'

import Utils from 'utils'

import UserImage from 'components/blocks/UserImage'
import { Column, Row, Text } from 'components/ui'

import { Container, ContainerProps, Message, Time } from './styles'
import UnreadCounter from './UnreadCounter'

type Props = ContainerProps & {
  item: Api.ChatChannel
  selectable?: boolean
  selected?: boolean
  onPress?: () => void
  onToggleSelection?: () => void
}

function ChannelDefaultItem({ item, onPress, ...rest }: Props) {
  const { viewer } = useApp()

  const participants = viewer ? Utils.Chat.getOtherParticipants(item, viewer) : []
  const name = viewer ? Utils.Chat.getConversationName(item, viewer) : ''
  const unread = item.hasUnreadMessages
  const user = head(participants)?.user
  const incoming = item.lastMessage?.userId !== viewer?.id
  const isGroupOrChannel =
    item.kind === ChatChannelKind.Group || item.kind === ChatChannelKind.Broadcast

  const messageContent = useMemo(() => {
    const attachment = head(item.lastMessage?.attachments)

    switch (attachment?.kind) {
      case ChatAttachmentKind.Audio:
        return '🎤 Audio'
      case ChatAttachmentKind.Image:
        return '📷 Image'
      case ChatAttachmentKind.Video:
        return '📹 Video'
      default:
        break
    }

    switch (item.lastMessage?.systemKind) {
      case ChatMessageSystemKind.RequestCrypto:
        return '💰 Request'
      case ChatMessageSystemKind.SendCrypto:
        return '💰 Transaction'
      default:
        break
    }

    return item.lastMessage?.content
  }, [item])

  const metaEl = useMemo(() => {
    if (item.unreadCount > 0) {
      return <UnreadCounter count={item.unreadCount} ml={3} />
    }

    if (incoming) {
      return null
    }

    if (item.lastMessage?.read) {
      return <DoubleTickIcon fill="chat.channelItem.readIndicator.tintColor" ml={3} />
    }

    return <TickIcon fill="chat.channelItem.readIndicator.tintColor" ml={3} />
  }, [item, incoming])

  if (!viewer) {
    return null
  }

  return (
    <Container {...pick(rest)} onPress={onPress}>
      {isGroupOrChannel ? (
        <UserImage
          image={item.avatar?.medium?.url}
          label={name}
          labelColorString={item.id}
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

      <Column ml={5} py={4} justifyCenter stretch>
        <Column height="50px" justifyCenter>
          <Row alignCenter justifyBetween>
            <Text fontSize={2} lineHeight={3} numberOfLines={1} semiBold stretch>
              {name}
            </Text>

            {item.lastMessage ? (
              <Time fontSize={0} ml={3} unread={unread}>
                {Utils.Chat.getRelativeTime(item.lastMessage)}
              </Time>
            ) : null}
          </Row>

          {item.lastMessage ? (
            <Row height="22px" alignCenter justifyBetween>
              <Message numberOfLines={1} unread={unread} medium stretch>
                {messageContent}
              </Message>

              {metaEl}
            </Row>
          ) : null}
        </Column>
      </Column>
    </Container>
  )
}

export default memo(
  ChannelDefaultItem,
  arePropsEqual<Props>(['onPress']),
)
