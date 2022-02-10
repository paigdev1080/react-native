import React, { memo, useMemo } from 'react'
import { pick } from '@styled-system/props'

import head from 'lodash/head'

import { ChatAttachmentKind } from 'constants/enums'
import { ChatChannelKind, ChatMessageSystemKind } from 'constants/values'

import { useApp } from 'services/app'
import { arePropsEqual } from 'services/data'

import Utils from 'utils'

import { UserImage } from 'components/blocks'
import { Column, Row, Text } from 'components/ui'

import { Container, ContainerProps, Message, Time } from './styles'

type Props = ContainerProps & {
  item: Api.ChatChannel
  selectable?: boolean
  selected?: boolean
  onPress?: () => void
  onToggleSelection?: () => void
}

function ChannelItem({ item, onPress, ...rest }: Props) {
  const { viewer } = useApp()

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

  if (!viewer) {
    return null
  }

  const participants = Utils.Chat.getOtherParticipants(item, viewer)
  const name = Utils.Chat.getConversationName(item, viewer)
  const unread = item.hasUnreadMessages
  const user = head(participants)?.user
  const incoming = item.lastMessage?.userId !== viewer?.id
  const isGroupOrChannel =
    item.kind === ChatChannelKind.Group || item.kind === ChatChannelKind.Broadcast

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
        <Column height="50px" justifyAround>
          <Row alignCenter justifyBetween>
            <Text fontSize={2} numberOfLines={1} bold stretch>
              {name}
            </Text>

            {!!item.lastMessage && (
              <Time fontSize={0} ml={3} unread={unread}>
                {Utils.Chat.getRelativeTime(item.lastMessage)}
              </Time>
            )}
          </Row>

          {!!item.lastMessage && (
            <Row height="20px" alignCenter justifyBetween>
              <Message numberOfLines={1} unread={unread} medium stretch>
                {messageContent}
              </Message>
            </Row>
          )}
        </Column>
      </Column>
    </Container>
  )
}

// {renderMeta()}

export default memo(
  ChannelItem,
  arePropsEqual<Props>(['onPress']),
)
