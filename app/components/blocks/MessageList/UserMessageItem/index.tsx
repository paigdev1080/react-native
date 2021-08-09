import React, { ElementRef, memo, useCallback, useMemo, useRef, useState } from 'react'
import { DateTime } from 'luxon'

import compact from 'lodash/compact'

import { doubleTickIcon, pencil2Icon, tickIcon } from 'assets/images'

import { ChatAttachmentKind } from 'constants/enums'

import { useApp } from 'services/app'
import { useScopedI18n } from 'services/i18n'

import Utils from 'utils'

import { AttachmentListItem } from 'components/blocks/ListItems'
import UserImage from 'components/blocks/UserImage'
import { ActionSheet, Column, Hyperlink, Icon, Row } from 'components/ui'

import Audio from './Audio'
import ImageVideo from './ImageVideo'
import { ATTACHMENT_SIZE, Bubble, Content, Time } from './styles'

type Props = {
  message: App.ChatMessage
  nextMessage: App.ChatMessage | null
  showAvatar: boolean
  onAttachmentActions?: (attachment: App.ChatAttachment) => void
  onAttachmentPresent?: (attachment?: App.ChatAttachment) => void
  onDeleteMessage: (message: App.ChatMessage) => void
  onEditMessage: (message: App.ChatMessage) => void
  onURLPresent?: (url: string) => void
}

// TODO: refactor
// TODO: extract action sheet
// TODO: extract context (useApp)
function UserMessageItem({
  message,
  nextMessage,
  showAvatar,
  onAttachmentActions,
  onAttachmentPresent,
  onDeleteMessage,
  onEditMessage,
  onURLPresent,
}: Props) {
  const { viewer } = useApp()
  const sheetRef = useRef<ElementRef<typeof ActionSheet>>(null)
  const s = useScopedI18n('block.messageList')

  const sameDate = Utils.Chat.isSameDate(message, nextMessage)
  // const sameTime = Utils.Chat.isSameTime(message, nextMessage)
  const sameUser = Utils.Chat.isSameUser(message, nextMessage)
  // const lastRead = Utils.Chat.isLastRead(message, nextMessage)
  const incoming = message.userId !== viewer?.id
  const nickname = Utils.User.getNickname(message.user)

  const [editOptionAvailable, setEditOptionAvailable] = useState(true)

  const renderRead = () => {
    if (incoming) return null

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
          tintColor="chat.userMessageItem.editedIndicator.tintColor"
        />
      )}

      {renderRead()}
    </Row>
  )

  const handleLongPress = useCallback(
    (editAvailable) => () => {
      setEditOptionAvailable(editAvailable)
      sheetRef.current?.show()
    },
    [],
  )

  const handleEditMessage = useCallback(() => {
    onEditMessage(message)
  }, [message, onEditMessage])

  const handleDeleteMessage = useCallback(() => {
    onDeleteMessage(message)
  }, [message, onDeleteMessage])

  const renderAttachments = (attachments) => {
    if (
      attachments[0]?.kind === ChatAttachmentKind.Image ||
      attachments[0]?.kind === ChatAttachmentKind.Video
    ) {
      return (
        <ImageVideo
          attachments={attachments}
          onLongPress={onAttachmentActions}
          onPress={onAttachmentPresent}
        />
      )
    }

    if (attachments[0]?.kind === ChatAttachmentKind.Link) {
      return null
    }

    return (
      <Column>
        {attachments.map((attachment, index) => {
          if (attachment.kind === ChatAttachmentKind.Animation) {
            return (
              <AttachmentListItem
                attachment={attachment}
                dimensions={{ size: ATTACHMENT_SIZE }}
                key={attachment.id}
                mt={index > 0 ? 2 : 0}
                rounded
                onLongPress={() => {
                  onAttachmentActions?.(attachment)
                }}
                onPress={() => {
                  onAttachmentPresent?.(attachment)
                }}
              />
            )
          }

          return (
            <Audio
              attachment={attachment}
              incoming={incoming}
              key={attachment.id}
              onLongPress={handleLongPress(false)}
            />
          )
        })}
      </Column>
    )
  }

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

  return (
    <Row
      mb={sameDate ? (sameUser ? 2 : 3) : 3} // eslint-disable-line no-nested-ternary
      mx={5}
      pl={incoming ? 0 : 8}
      pr={incoming ? 8 : 0}
    >
      {incoming && showAvatar && (
        <UserImage
          image={message.user?.profile?.avatar?.medium?.url}
          label={nickname}
          labelColorString={message.userId}
          mr={3}
          size={32}
        />
      )}

      <Column alignEnd={!incoming} alignStart={incoming} stretch>
        <Row alignEnd>
          {!!message.content && (
            <Bubble incoming={incoming} px={3} py={4}>
              <Content fontSize={2} lineHeight={1} onLongPress={handleLongPress(true)}>
                <Hyperlink onURLPress={onURLPresent}>{message.content}</Hyperlink>
              </Content>
              {linkAttachment}
            </Bubble>
          )}
        </Row>

        {message.attachments.length ? renderAttachments(message.attachments) : null}
        {renderMeta()}
      </Column>

      {!incoming && (
        <ActionSheet
          options={compact([
            editOptionAvailable && {
              label: s('action.message.option.editMessage'),
              onPress: handleEditMessage,
            },
            {
              label: s('action.message.option.deleteMessage'),
              onPress: handleDeleteMessage,
            },
          ])}
          ref={sheetRef}
          title={s('action.message.title')}
        />
      )}
    </Row>
  )
}

export default memo(UserMessageItem)
