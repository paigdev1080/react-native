import React, { ElementRef, useCallback, useEffect, useRef, useState } from 'react'
import { Alert } from 'react-native'
import { useMutation, useQuery, useSubscription } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import joinToChannelMutation from 'graphql/mutations/chat/joinToChannel.graphql'
import readMessagesMutation from 'graphql/mutations/chat/readMessages.graphql'
import channelQuery from 'graphql/queries/chat/channel.graphql'
import chatChannelUserExpelledSubscription from 'graphql/subscriptions/chat/channelUserExpelled.graphql'

import { AttachmentType, ChatAttachmentKind } from 'constants/enums'
import { ATTACHMENT_MAX_SIZE_MB, ChatMessageContentType } from 'constants/values'

import { useApp } from 'services/app'
import { uploadAttachments } from 'services/file'
import { Item as GiphyItem } from 'services/giphy'
import t, { useScopedI18n } from 'services/i18n'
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
import { KeyboardSpacer } from 'components/new/ui'
import { Button, Column } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onMessageAttachmentsPresent?: (message: Api.ChatMessage, attachment?: Api.ChatAttachment) => void
  onRequestCoins?: (channelId: string) => void
  onSendCoins?: (channelId: string) => void
  onShouldClose?: () => void
  onSystemMessageAction?: (message: Api.ChatMessage) => void
  onURLPresent?: (url: string) => void
}

interface MessageReplyData {
  message: Api.ChatMessage
  attachment?: App.ChatAttachment
}

function ChannelScreen({
  route,
  onMessageAttachmentsPresent,
  onRequestCoins,
  onSendCoins,
  onShouldClose,
  onSystemMessageAction,
  onURLPresent,
}: Props) {
  const s = useScopedI18n('screen.channel')
  const listRef = useRef<ElementRef<typeof MessageList>>(null)
  const inputRef = useRef<ElementRef<typeof MessageInput>>(null)

  const [stickersPresented, setStickersPresented] = useState(false)
  const [eMessage, setEMessage] = useState<Api.ChatMessage | null>(null)
  const [modalAttachment, setModalAttachment] = useState<Api.ChatAttachment | undefined>(undefined)
  const [messageReplyData, setMessageReplyData] = useState<MessageReplyData | undefined>(undefined)

  const { bottom } = useSafeAreaInsets()
  const channelId = route.params?.channelId

  const { viewer } = useApp()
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

  const { data: cData, loading: channelLoading } = useQuery(channelQuery, {
    variables: { channelId },
  })

  const [joinToChannel] = useMutation(joinToChannelMutation, {
    // TODO: hotfix for lack of proper channel updater
    refetchQueries: [{ query: channelQuery, variables: { channelId } }],
  })

  const channel = cData?.channel
  const inputValue = eMessage?.content || ''
  const isOwner = channel?.creatorId === viewer?.id
  const isParticipant = channel?.isParticipant ?? false

  const [readMessages] = useMutation(readMessagesMutation, {
    variables: { channelId },
  })

  const handleCloseChannel = useCallback(() => {
    Alert.alert('Oops', 'You have been deleted from the channel', [{ text: 'Ok' }])
    onShouldClose?.()
  }, [onShouldClose])

  useSubscription(chatChannelUserExpelledSubscription, {
    variables: { channelId },
    onSubscriptionData: handleCloseChannel,
  })

  useEffect(() => {
    if (channel?.hasUnreadMessages) readMessages()
  }, [channel, readMessages])

  const handleSendMessage = useCallback(
    async (content?: string, contentType: ChatMessageContentType = ChatMessageContentType.Text) => {
      try {
        if (eMessage) {
          setEMessage(null)
          await editMessage(eMessage, content)
        } else {
          setMessageReplyData(undefined)
          await createMessage(content, contentType, messageReplyData?.message.id)
          listRef.current?.scrollToBottom()
        }
      } catch (error: any) {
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
      attachments?: any[],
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
      } catch (error: any) {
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
      } catch (error: any) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [deleteMessage],
  )

  const handleJoinChannel = async () => {
    try {
      await joinToChannel({ variables: { channelId } })
    } catch (error: any) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }

  const handleEditMessage = useCallback((message: Api.ChatMessage) => {
    setEMessage(message)
  }, [])

  const handleCancelInput = useCallback(() => {
    setEMessage(null)
  }, [])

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
      } catch (error: any) {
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

  const handleMessageReply = useCallback(
    (message: Api.ChatMessage, attachment?: App.ChatAttachment) => {
      setMessageReplyData({ message, attachment })
    },
    [],
  )
  return (
    <Column stretch>
      <MessageList
        actionsDisabled={!isOwner}
        loadingMore={loadingMore}
        messages={messages}
        ref={listRef}
        extended
        onAttachmentPresent={handleAttachmentPresent}
        onDeleteMessage={handleDeleteMessage}
        onEditMessage={handleEditMessage}
        onLoadMore={loadMore}
        onMessageReply={handleMessageReply}
        onSystemMessageAction={onSystemMessageAction}
        onURLPresent={onURLPresent}
      />

      {!isParticipant && !channelLoading && (
        <Column backgroundColor="backgroundAccent">
          <SafeAreaView style={{ width: '100%' }} bottom>
            <Column px={6} py={4} borderTop>
              <Button title={s('button.join')} onPress={handleJoinChannel} />
            </Column>
          </SafeAreaView>
        </Column>
      )}

      {isOwner && (
        <Column backgroundColor="backgroundAccent">
          <SafeAreaView style={{ width: '100%' }} bottom>
            {messageReplyData ? (
              <MessageReplyPreview
                attachment={messageReplyData.attachment}
                message={messageReplyData.message}
                borderTop
                onCancel={() => {
                  setMessageReplyData(undefined)
                }}
              />
            ) : null}
            <Column pt={4} px={6} borderTop>
              <MessageInput
                editing={!!eMessage}
                ref={inputRef}
                value={inputValue}
                onCancelInput={handleCancelInput}
                onRecordingFinish={handleRecordingFinish}
                onSendMessage={handleSendMessage}
                onStickersPress={handleStickersPress}
                onTextInputFocus={handleMessageInputFocus}
              />
              {!stickersPresented && (
                <MessageApplications transactionsDisabled onAction={handleApplicationsAction} />
              )}
              {stickersPresented && <GifSearch onSelect={handleGifSelect} />}
            </Column>
            <AttachmentModal
              attachment={modalAttachment}
              visible={!!modalAttachment}
              onHide={() => {
                setModalAttachment(undefined)
              }}
            />
          </SafeAreaView>

          <KeyboardSpacer topSpacing={-bottom} />
        </Column>
      )}
    </Column>
  )
}

export default ChannelScreen
