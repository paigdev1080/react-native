import React, { ElementRef, memo, useCallback, useRef, useState } from 'react'
import { TouchableOpacity } from 'react-native'
import { DateTime } from 'luxon'

import compact from 'lodash/compact'

import { doubleTickIcon, pencil2Icon, tickIcon } from 'assets/images'

import { ChatAttachmentKind } from 'constants/enums'

import { useApp } from 'services/app'
import { useScopedI18n } from 'services/i18n'

import Utils from 'utils'

import { ImageModal, VideoModal } from 'components/blocks'
import UserImage from 'components/blocks/UserImage'
import { ActionSheet, Column, Hyperlink, Icon, Row } from 'components/ui'

import Audio from './Audio'
import { ATTACHMENT_SIZE, Bubble, Content, ImageAttachment, Time } from './styles'
import Video from './Video'

type Props = {
  message: Api.ChatMessage
  nextMessage: Api.ChatMessage | null
  showAvatar: boolean
  onDeleteMessage: (message: Api.ChatMessage) => void
  onEditMessage: (message: Api.ChatMessage) => void
}

// TODO: extract modals
function UserMessageItem({
  message,
  nextMessage,
  showAvatar,
  onDeleteMessage,
  onEditMessage,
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
  const [imageModalState, setImageModalState] = useState({
    visibility: false,
    index: 0,
  })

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

  const renderAttachments = (attachments) => (
    <Column mt={2}>
      {attachments.map((attachment, index) => (
        // TODO: implement attachments components properly !!!

        <TouchableOpacity
          activeOpacity={0.7}
          key={attachment.id}
          onPress={() =>
            setImageModalState({
              visibility: true,
              index,
            })
          }
        >
          {attachment.kind === ChatAttachmentKind.Animation && (
            <ImageAttachment
              height={ATTACHMENT_SIZE}
              image={attachment?.content?.url}
              width={ATTACHMENT_SIZE}
            />
          )}
          {attachment.kind === ChatAttachmentKind.Image && (
            <ImageAttachment
              height={ATTACHMENT_SIZE}
              image={attachment?.content?.url}
              width={ATTACHMENT_SIZE}
            />
          )}
          {attachment.kind === ChatAttachmentKind.Video && <Video attachment={attachment} />}
          {attachment.kind === ChatAttachmentKind.Audio && (
            <Audio
              attachment={attachment}
              incoming={incoming}
              onLongPress={handleLongPress(false)}
            />
          )}
        </TouchableOpacity>
      ))}
    </Column>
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

          {message.content && (
            <Bubble incoming={incoming} px={3} py={4}>
              <Content fontSize={2} lineHeight={1} onLongPress={handleLongPress(true)}>
                <Hyperlink>{message.content}</Hyperlink>
              </Content>
            </Bubble>
          )}
        </Row>

        {message.attachments.length ? renderAttachments(message.attachments) : null}

        <Row>
          {incoming && showAvatar && <Row mr={3} width={32} />}
          {renderMeta()}
        </Row>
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

      {message.attachments.length &&
      message.attachments[imageModalState.index].kind === ChatAttachmentKind.Image ? (
        <ImageModal
          url={message.attachments[imageModalState.index].content.url}
          visible={imageModalState.visibility}
          onHide={() => {
            setImageModalState({
              visibility: false,
              index: 0,
            })
          }}
        />
      ) : null}

      {message.attachments.length &&
      message.attachments[imageModalState.index].kind === ChatAttachmentKind.Video ? (
        <VideoModal
          url={message.attachments[imageModalState.index].content.url}
          visible={imageModalState.visibility}
          onHide={() => {
            setImageModalState({
              visibility: false,
              index: 0,
            })
          }}
        />
      ) : null}
    </Row>
  )
}

export default memo(UserMessageItem)
