import React, { useMemo } from 'react'
import { DateTime } from 'luxon'

import { doubleTickIcon, pencil2Icon, tickIcon } from 'assets/images'

import { ChatAttachmentKind } from 'constants/enums'

import Utils from 'utils'

import { AttachmentListItem } from 'components/blocks/ListItems'
import UserImage from 'components/blocks/UserImage'
import { Column, Hyperlink, Icon, Row } from 'components/ui'

import Audio from './Audio'
import ImageVideo from './ImageVideo'
import ReplyToMessage from './ReplyToMessage'
import { ATTACHMENT_SIZE, Bubble, Time } from './styles'

type Props = {
  message: App.ChatMessage
  nextMessage: App.ChatMessage | null
  showAvatar: boolean
  viewer?: Api.Viewer
  onAttachmentPresent?: (attachment: App.ChatAttachment) => void
  onMessageActions?: (attachment?: App.ChatAttachment) => void
  onURLPresent?: (url: string) => void
}

function UserMessageItem({
  message,
  nextMessage,
  showAvatar,
  viewer,
  onAttachmentPresent,
  onMessageActions,
  onURLPresent,
}: Props) {
  const info = useMemo(
    () => ({
      sameDate: Utils.Chat.isSameDate(message, nextMessage),
      sameUser: Utils.Chat.isSameUser(message, nextMessage),
      incoming: message.userId !== viewer?.id,
      nickname: Utils.User.getNickname(message.user),
    }),
    [message, nextMessage, viewer],
  )

  const content = useMemo(() => {
    // TODO: hotfix for stupidity
    if (
      message.content === '📷 Image' ||
      message.content === '📹 Video' ||
      message.content === '🎤 Audio'
    ) {
      return null
    }

    return message.content
  }, [message])

  const linkAttachment = useMemo(() => {
    const attachment = message.attachments?.[0]
    if (
      !attachment ||
      attachment.kind !== ChatAttachmentKind.Link ||
      (!attachment.content.title && !attachment.content.imageUrl && !attachment.content.description)
    )
      return null

    return (
      <AttachmentListItem
        attachment={attachment}
        mt={3}
        onPress={() => {
          onURLPresent?.(attachment.content.url)
        }}
      />
    )
  }, [message, onURLPresent])

  const mediaAttachments = useMemo(() => {
    const attachment = message.attachments?.[0]

    switch (attachment?.kind) {
      case ChatAttachmentKind.Image:
      case ChatAttachmentKind.Video:
        return (
          <ImageVideo
            attachments={message.attachments}
            onLongPress={onMessageActions}
            onPress={onAttachmentPresent}
          />
        )
      case ChatAttachmentKind.Animation:
        return (
          <AttachmentListItem
            attachment={attachment}
            dimensions={{ size: ATTACHMENT_SIZE }}
            key={attachment.id}
            rounded
            onLongPress={() => {
              onMessageActions?.(attachment)
            }}
            onPress={() => {
              onAttachmentPresent?.(attachment)
            }}
          />
        )
      case ChatAttachmentKind.Audio:
        return (
          <Audio
            attachment={attachment}
            incoming={info.incoming}
            key={attachment.id}
            onLongPress={() => {
              onMessageActions?.(attachment)
            }}
          />
        )
      default:
        return null
    }
  }, [info, message, onAttachmentPresent, onMessageActions])

  const readStatus = useMemo(() => {
    if (info.incoming) return null

    if (message.read) {
      return (
        <Icon
          glyph={doubleTickIcon}
          ml={2}
          size={13}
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
  }, [info, message])

  const meta = useMemo(
    () => (
      <Row mt={2} alignCenter>
        <Time fontSize={0}>
          {DateTime.fromISO(message?.createdAt)?.toLocaleString(DateTime.TIME_SIMPLE)}
        </Time>

        {message.edited && (
          <Icon
            glyph={pencil2Icon}
            ml={2}
            size={10}
            tintColor="chat.userMessageItem.editedIndicator.tintColor"
          />
        )}

        {readStatus}
      </Row>
    ),
    [message, readStatus],
  )

  // TODO: these margins don't belong here
  return (
    <Row
      mb={info.sameDate ? (info.sameUser ? 2 : 3) : 3} // eslint-disable-line no-nested-ternary
      mx={5}
      pl={info.incoming ? 0 : 8}
      pr={info.incoming ? 8 : 0}
    >
      {info.incoming && showAvatar && (
        <UserImage
          image={message.user?.profile?.avatar?.medium?.url}
          label={info.nickname}
          labelColorString={message.userId}
          mr={3}
          size={32}
        />
      )}
      <Column alignEnd={!info.incoming} alignStart={info.incoming} stretch>
        <Row alignEnd>
          {!!content && (
            <Bubble incoming={info.incoming} px={3} py={4} onLongPress={() => onMessageActions?.()}>
              <ReplyToMessage mb={1} message={message.replyTo} />
              <Hyperlink onURLPress={onURLPresent}>{content}</Hyperlink>
              {linkAttachment}
            </Bubble>
          )}
        </Row>
        {mediaAttachments}
        {meta}
      </Column>
    </Row>
  )
}

export default UserMessageItem
