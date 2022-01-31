import React, { ElementRef, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Platform } from 'react-native'
import { useMutation, useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'
import KeyboardSpacer from 'react-native-keyboard-spacer'

import some from 'lodash/some'

import readMessagesMutation from 'graphql/mutations/chat/readMessages.graphql'
import channelQuery from 'graphql/queries/chat/channel.graphql'

import { AttachmentType, ChatAttachmentKind, ChatMessageContentType } from 'constants/enums'
import { ATTACHMENT_MAX_SIZE_MB, ChatChannelKind } from 'constants/values'

import { uploadAttachments } from 'services/file'
import { Item as GiphyItem } from 'services/giphy'
import t from 'services/i18n'
import { useChannelMessages } from 'services/message'
import { SafeAreaView, useSafeAreaInsets } from 'services/safeArea'
import { showError } from 'services/toast'

import Utils from 'utils'

import { ImagePickerCoordinator } from 'coordinators'

import {
  AttachmentModal,
  GifSearch,
  MessageApplications,
  MessageInput,
  MessageList,
  MessageReplyPreview,
} from 'components/blocks'
import { Column } from 'components/ui'

import Styles from './styles'

interface MessageReplyData {
  message: Api.ChatMessage
  attachment?: App.ChatAttachment
}

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onMessageAttachmentsPresent?: (message: Api.ChatMessage, attachment?: Api.ChatAttachment) => void
  onRequestCoins?: (channelId: string) => void
  onSendCoins?: (channelId: string) => void
  onSystemMessageAction?: (message: Api.ChatMessage) => void
  onURLPresent?: (url: string) => void
}

function ConversationScreen({
  route,
  onMessageAttachmentsPresent,
  onRequestCoins,
  onSendCoins,
  onSystemMessageAction,
  onURLPresent,
}: Props) {
  const listRef = useRef<ElementRef<typeof MessageList>>(null)
  const inputRef = useRef<ElementRef<typeof MessageInput>>(null)

  const [stickersPresented, setStickersPresented] = useState(false)
  const [eMessage, setEMessage] = useState<Api.ChatMessage | null>(null)
  const [modalAttachment, setModalAttachment] = useState<Api.ChatAttachment | undefined>(undefined)
  const [stickersPresentedWideOpened, setStickersPresentedWideOpened] = useState(false)
  const [screenHeight, setScreenHeight] = useState<number | undefined>(undefined)
  const [messageReplyData, setMessageReplyData] = useState<MessageReplyData | undefined>(undefined)

  const handleStickersPresentedWideOpenedChanged = useCallback((value) => {
    setStickersPresentedWideOpened(value)
  }, [])

  const { bottom } = useSafeAreaInsets()
  const channelId = route.params?.channelId

  const {
    messages,
    loadMore,
    loadingMore,
    createMessage,
    createMessageIncludingAttachment,
    editMessage,
    deleteMessage,
    sendAttachment,
  } = useChannelMessages(channelId)

  const { data: cData } = useQuery(channelQuery, {
    variables: { channelId },
  })

  const channel = cData?.channel

  const isGroup = channel?.kind === ChatChannelKind.Group
  const isDM = channel?.kind === ChatChannelKind.Direct
  const inputValue = eMessage?.content || ''

  const hasUnreadMessages = useMemo(() => {
    if (!channel || !messages) return false
    return some(messages, (message) => Utils.Chat.isUnread(channel, message))
  }, [channel, messages])

  const [readMessages] = useMutation(readMessagesMutation, {
    variables: { channelId },
  })

  useEffect(() => {
    readMessages()
  }, [hasUnreadMessages, readMessages])

  const handleSendMessage = useCallback(
    async (
      content?: string,
      attachments: any[] = [],
      contentType: ChatMessageContentType = ChatMessageContentType.Text,
    ) => {
      try {
        if (eMessage) {
          setEMessage(null)
          await editMessage(eMessage, content)
        } else {
          await createMessage(content, contentType, messageReplyData?.message.id)
          setMessageReplyData(undefined)
          listRef.current?.scrollToBottom()
        }
      } catch (error) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [eMessage, editMessage, createMessage, messageReplyData],
  )

  const handleSendMessageIncludingAttachment = useCallback(
    async (
      content?: string,
      attachments: any[] = [],
      contentType: ChatMessageContentType = ChatMessageContentType.Text,
    ) => {
      try {
        if (eMessage) {
          setEMessage(null)
          await editMessage(eMessage, content)
        } else {
          await createMessageIncludingAttachment(content, attachments, contentType)
          listRef.current?.scrollToBottom()
        }
      } catch (error) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [eMessage, editMessage, createMessageIncludingAttachment],
  )

  const handleDeleteMessage = useCallback(
    async (message: Api.ChatMessage) => {
      try {
        await deleteMessage(message.id)
      } catch (error) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [deleteMessage],
  )

  const handleEditMessage = useCallback((message: Api.ChatMessage) => {
    setEMessage(message)
  }, [])

  const handleCancelInput = useCallback(() => {
    setEMessage(null)
  }, [])

  const handleMessageReply = useCallback(
    (message: Api.ChatMessage, attachment?: App.ChatAttachment) => {
      setMessageReplyData({ message, attachment })
    },
    [],
  )

  const handleRecordingFinish = useCallback(
    async (filepath: string, duration?: number) => {
      try {
        const attachments = await uploadAttachments(
          [
            {
              uri: filepath,
              type: AttachmentType.VoiceMessage,
              meta: { duration },
            },
          ],
          channelId,
        )
        if (!attachments.length) return

        await handleSendMessageIncludingAttachment(
          undefined,
          attachments,
          ChatMessageContentType.Attachment,
        )
      } catch (error) {
        showError({
          title: 'Error',
          message: Utils.Error.formatMessage(error.message, { size: ATTACHMENT_MAX_SIZE_MB }),
        })
      }
    },
    [handleSendMessageIncludingAttachment, channelId],
  )

  const handleMessageInputFocus = useCallback(() => {
    setStickersPresented(false)
  }, [])

  const handleStickersPress = useCallback(() => {
    inputRef.current?.blurTextInput?.()
    setStickersPresented(!stickersPresented)
  }, [stickersPresented])

  const handleGifSelect = useCallback(
    async (item: GiphyItem) => {
      setStickersPresented(false)
      await handleSendMessageIncludingAttachment(
        undefined,
        [
          {
            url: item.urlMedium ?? item.url,
            kind: ChatAttachmentKind.Animation,
          },
        ],
        ChatMessageContentType.Attachment,
      )
    },
    [handleSendMessageIncludingAttachment],
  )

  const handleApplicationsAction = useCallback(
    (action, options) => {
      if (!channelId) return

      switch (action) {
        case MessageApplications.Action.Camera:
          sendAttachment(
            ImagePickerCoordinator.Source.Camera,
            options?.cameraType === MessageApplications.CameraType.Video ? 'video' : 'photo',
          )
          break
        case MessageApplications.Action.RequestCoins:
          onRequestCoins?.(channelId)
          break
        case MessageApplications.Action.SendCoins:
          onSendCoins?.(channelId)
          break
        case MessageApplications.Action.SendAttachment:
          sendAttachment(ImagePickerCoordinator.Source.ImageLibrary)
          break
        default:
          break
      }
    },
    [channelId, sendAttachment, onRequestCoins, onSendCoins],
  )

  const handleAttachmentPresent = useCallback(
    (message: Api.ChatMessage, attachment?: Api.ChatAttachment) => {
      if (message.attachments.length === 1) {
        setModalAttachment(message.attachments[0])
      } else {
        onMessageAttachmentsPresent?.(message, attachment)
      }
    },
    [onMessageAttachmentsPresent],
  )

  const spacer = useMemo(
    () =>
      Platform.select({
        ios: <KeyboardSpacer topSpacing={-bottom} />,
        default: null,
      }),
    [bottom],
  )

  const handleContainerLayout = useCallback((event) => {
    setScreenHeight(event?.nativeEvent?.layout?.height)
  }, [])

  return (
    <Column stretch onLayout={handleContainerLayout}>
      <MessageList
        loadingMore={loadingMore}
        messages={messages || []}
        ref={listRef}
        showAvatar={isGroup}
        onAttachmentPresent={handleAttachmentPresent}
        onDeleteMessage={handleDeleteMessage}
        onEditMessage={handleEditMessage}
        onLoadMore={loadMore}
        onMessageReply={handleMessageReply}
        onSystemMessageAction={onSystemMessageAction}
        onURLPresent={onURLPresent}
      />

      <Column backgroundColor="backgroundAccent">
        <SafeAreaView style={Styles.safeArea} bottom>
          {!!messageReplyData && (
            <MessageReplyPreview
              attachment={messageReplyData.attachment}
              message={messageReplyData.message}
              borderTop
              onCancel={() => {
                setMessageReplyData(undefined)
              }}
            />
          )}
          <Column pb={isGroup ? 5 : 0} pt={4} px={6} borderTop>
            <MessageInput
              editing={!!eMessage}
              ref={inputRef}
              stickersPresented={stickersPresented}
              stickersPresentedWideOpened={stickersPresentedWideOpened}
              value={inputValue}
              onCancelInput={handleCancelInput}
              onRecordingFinish={handleRecordingFinish}
              onSendMessage={handleSendMessage}
              onStickersPresentedWideOpenedChanged={handleStickersPresentedWideOpenedChanged}
              onStickersPress={handleStickersPress}
              onTextInputFocus={handleMessageInputFocus}
            />
            {!stickersPresented && (
              <MessageApplications
                transactionsDisabled={!isDM}
                onAction={handleApplicationsAction}
              />
            )}
            {stickersPresented && (
              <GifSearch
                screenHeight={screenHeight}
                stickersPresentedWideOpened={stickersPresentedWideOpened}
                onSelect={handleGifSelect}
              />
            )}
          </Column>
          <AttachmentModal
            attachment={modalAttachment}
            visible={!!modalAttachment}
            onHide={() => {
              setModalAttachment(undefined)
            }}
          />
        </SafeAreaView>
        {spacer}
      </Column>
    </Column>
  )
}

export default ConversationScreen
