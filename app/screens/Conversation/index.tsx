import React, { ElementRef, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ApolloCache, NetworkStatus, useMutation, useQuery, useSubscription } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'
import KeyboardSpacer from 'react-native-keyboard-spacer'

import concat from 'lodash/concat'
import map from 'lodash/map'
import merge from 'lodash/merge'
import reject from 'lodash/reject'
import some from 'lodash/some'

import createMessageMutation from 'graphql/mutations/chat/createMessage.graphql'
import deleteMessageMutation from 'graphql/mutations/chat/deleteMessage.graphql'
import editMessageMutation from 'graphql/mutations/chat/editMessage.graphql'
import readMessagesMutation from 'graphql/mutations/chat/readMessages.graphql'
import channelQuery from 'graphql/queries/chat/channel.graphql'
import messagesQuery from 'graphql/queries/chat/messages.graphql'
import messageCreatedChannelSubscription from 'graphql/subscriptions/chat/messageCreatedChannel.graphql'
import messageDeletedChannelSubscription from 'graphql/subscriptions/chat/messageDeletedChannel.graphql'
import messageEditedChannelSubscription from 'graphql/subscriptions/chat/messageEditedChannel.graphql'

import { AttachmentType, ChatAttachmentKind, ChatMessageContentType } from 'constants/enums'
import { ChatChannelKind } from 'constants/values'

import { uploadAttachments } from 'services/file'
import { Item as GiphyItem } from 'services/giphy'
import t from 'services/i18n'
import { invokeForPlatform } from 'services/picking'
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
} from 'components/blocks'
import { Column } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onMessageAttachmentsPresent?: (message: Api.ChatMessage, attachment?: Api.ChatAttachment) => void
  onRequestCoins?: (channelId: string) => void
  onSendCoins?: (channelId: string) => void
  onSystemMessageAction?: (message: Api.ChatMessage) => void
  onURLPresent?: (url: string) => void
}

const addMessage = (cache: ApolloCache<any>, message: Api.ChatMessage, query: any) => {
  const data: any = cache.readQuery(query)

  if (!data) {
    return
  }

  const messages = concat(message, data.messages.messages)
  cache.writeQuery({ ...query, data: { messages: { ...data.messages, messages } } })
}

const updateMessage = (cache: ApolloCache<any>, message: Api.ChatMessage, query: any) => {
  const data: any = cache.readQuery(query)

  if (!data) {
    return
  }

  const messages = map(data.messages.messages, (messageItem) =>
    messageItem.id === message.id ? message : messageItem,
  )
  cache.writeQuery({ ...query, data: { messages: { ...data.messages, messages } } })
}

const removeMessage = (cache: ApolloCache<any>, message: Api.ChatMessage, query: any) => {
  const data: any = cache.readQuery(query)

  if (!data) {
    return
  }

  const messages = reject(data.messages.messages, { id: message.id })
  cache.writeQuery({ ...query, data: { messages: { ...data.messages, messages } } })
}

// TODO: refactor. extract all data calls, updaters, etc. to service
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

  const { bottom } = useSafeAreaInsets()
  const channelId = route.params?.channelId

  const mQuery = useMemo(
    () => ({
      query: messagesQuery,
      variables: { channelId, first: 20 },
    }),
    [channelId],
  )

  const { data: cData } = useQuery(channelQuery, {
    variables: { id: channelId },
  })

  const { data: mData, networkStatus, fetchMore } = useQuery(mQuery.query, {
    variables: mQuery.variables,
    notifyOnNetworkStatusChange: true,
    fetchPolicy: 'network-only',
  })

  const cursor = mData?.messages?.lastCursor
  const loadingMore = networkStatus === NetworkStatus.fetchMore
  const channel = cData?.channel
  const messages = mData?.messages?.messages
  const isGroup = channel?.kind === ChatChannelKind.Group
  const isDM = channel?.kind === ChatChannelKind.Direct
  const inputValue = eMessage?.content || ''

  const hasUnreadMessages = useMemo(() => {
    if (!channel || !messages) return false
    return some(messages, (message) => Utils.Chat.isUnread(channel, message))
  }, [channel, messages])

  const [createMessage] = useMutation(createMessageMutation)
  const [editMessage] = useMutation(editMessageMutation)
  const [deleteMessage] = useMutation(deleteMessageMutation)
  const [readMessages] = useMutation(readMessagesMutation, {
    variables: { channelId },
  })

  useSubscription(messageCreatedChannelSubscription, {
    variables: { channelId },
    onSubscriptionData: ({ client, subscriptionData }) => {
      addMessage(client.cache, subscriptionData.data?.messageCreated, mQuery)
    },
  })

  useSubscription(messageEditedChannelSubscription, {
    variables: { channelId },
    skip: !channelId,
    onSubscriptionData: ({ client, subscriptionData }) => {
      updateMessage(client.cache, subscriptionData.data?.messageEdited, mQuery)
    },
  })

  useSubscription(messageDeletedChannelSubscription, {
    variables: { channelId },
    onSubscriptionData: ({ client, subscriptionData }) => {
      removeMessage(client.cache, subscriptionData.data?.messageDeleted, mQuery)
    },
  })

  useEffect(() => {
    readMessages()
  }, [hasUnreadMessages, readMessages])

  const handleLoadMore = useCallback(() => {
    if (!cursor || loadingMore) {
      return
    }

    fetchMore({
      variables: { after: cursor },
      // TODO: replace with "typePolicies"
      updateQuery: (prev: any, { fetchMoreResult }: any) => {
        const { messages: nextMessage, lastCursor: nextCursor } = fetchMoreResult.messages

        return merge({}, prev, {
          messages: {
            lastCursor: nextCursor,
            messages: concat(prev.messages.messages, nextMessage),
          },
        })
      },
    })
  }, [cursor, loadingMore, fetchMore])

  const handleSendMessage = useCallback(
    async (content?: string, attachments?: any[], contentType?: ChatMessageContentType) => {
      try {
        if (eMessage) {
          setEMessage(null)
          await editMessage({ variables: { content, id: eMessage.id } })
        } else {
          const allAttachments = attachments ? [...attachments] : []
          const firstLink = Utils.String.getFirstLink(content)
          if (firstLink) {
            allAttachments?.push({
              kind: ChatAttachmentKind.Link,
              url: firstLink,
            })
          }

          await createMessage({
            variables: { channelId, content, attachments: allAttachments, contentType },
          })
          listRef.current?.scrollToBottom()
        }
      } catch (error) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [channelId, eMessage, createMessage, editMessage],
  )

  const handleDeleteMessage = useCallback(
    async (message: Api.ChatMessage) => {
      try {
        await deleteMessage({ variables: { id: message.id } })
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

  const handleSendAttachment = useCallback(
    (source, mediaType = 'mixed') => {
      ImagePickerCoordinator.start({
        source,
        onFinish: async ({ assets, didCancel }) => {
          if (!assets?.length || didCancel) return

          const attachments = await uploadAttachments(
            assets.map((asset) => ({
              uri: asset.uri ?? '',
              // TODO: hotfix for attachment type for videos
              type: asset.duration !== undefined ? AttachmentType.Video : AttachmentType.Image,
              // --
            })),
            channelId,
          )
          if (!attachments.length) return

          await handleSendMessage(undefined, attachments, ChatMessageContentType.Attachment)
        },
        mediaType,
        selectionLimit: 0,
      })
    },
    [channelId, handleSendMessage],
  )

  const handleRecordingFinish = useCallback(
    async (filepath: string, duration?: number) => {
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

      await handleSendMessage(undefined, attachments, ChatMessageContentType.Attachment)
    },
    [handleSendMessage, channelId],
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
      await handleSendMessage(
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
    [handleSendMessage],
  )

  const handleApplicationsAction = useCallback(
    (action, options) => {
      if (!channelId) return

      switch (action) {
        case MessageApplications.Action.Camera:
          handleSendAttachment(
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
          handleSendAttachment(ImagePickerCoordinator.Source.ImageLibrary)
          break
        default:
          break
      }
    },
    [channelId, onRequestCoins, onSendCoins, handleSendAttachment],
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

  const renderSpacer = () =>
    invokeForPlatform({
      ios: () => <KeyboardSpacer topSpacing={-bottom} />,
    })

  return (
    <Column stretch>
      <MessageList
        loadingMore={loadingMore}
        messages={mData?.messages?.messages || []}
        ref={listRef}
        showAvatar={isGroup}
        onAttachmentPresent={handleAttachmentPresent}
        onDeleteMessage={handleDeleteMessage}
        onEditMessage={handleEditMessage}
        onLoadMore={handleLoadMore}
        onSystemMessageAction={onSystemMessageAction}
        onURLPresent={onURLPresent}
      />

      <Column backgroundColor="backgroundAccent">
        <SafeAreaView style={{ width: '100%' }} bottom>
          <Column pb={isGroup ? 5 : 0} pt={4} px={6} borderTop>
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
              <MessageApplications
                transactionsDisabled={!isDM}
                onAction={handleApplicationsAction}
              />
            )}
            {stickersPresented && <GifSearch mt={2} onSelect={handleGifSelect} />}
          </Column>

          <AttachmentModal
            attachment={modalAttachment}
            visible={!!modalAttachment}
            onHide={() => {
              setModalAttachment(undefined)
            }}
          />
        </SafeAreaView>

        {renderSpacer()}
      </Column>
    </Column>
  )
}

export default ConversationScreen
