import { useCallback, useEffect, useMemo, useState } from 'react'
import { NetworkStatus, useMutation, useQuery, useSubscription } from '@apollo/client'

import concat from 'lodash/concat'
import filter from 'lodash/filter'
import find from 'lodash/find'
import merge from 'lodash/merge'

import createMessageMutation from 'graphql/mutations/chat/createMessage.graphql'
import deleteMessageMutation from 'graphql/mutations/chat/deleteMessage.graphql'
import editMessageMutation from 'graphql/mutations/chat/editMessage.graphql'
import messagesQuery from 'graphql/queries/chat/messages.graphql'
import userQuery from 'graphql/queries/chat/user.graphql'
import messageCreatedSubscription from 'graphql/subscriptions/chat/messageCreated.graphql'
import messageDeletedSubscription from 'graphql/subscriptions/chat/messageDeleted.graphql'
import messageUpdatedSubscription from 'graphql/subscriptions/chat/messageUpdated.graphql'

import { AttachmentType, ChatAttachmentKind, Event } from 'constants/enums'
import { AppError } from 'constants/errors'
import { ATTACHMENT_MAX_SIZE_MB, ChatMessageContentType } from 'constants/values'

import { useApp } from 'services/app'
import EventBus from 'services/eventBus'
import { uploadAttachments } from 'services/file'
import { showError } from 'services/toast'

import Utils from 'utils'

import ImagePickerCoordinator, { MediaType, Source } from 'coordinators/ImagePicker'

import { addMessage, constructChatMessage, removeLast, removeMessage, updateMessage } from './utils'

function MessageManager() {
  // TODO: useless ?
  return null
}

// TODO: refactor further
function useChannelMessages(channelId?: string) {
  const [uploadMessages, setUploadMessages] = useState<App.ChatMessage[]>([])

  const { viewer } = useApp()

  const mQuery = useMemo(
    () => ({
      query: messagesQuery,
      variables: { channelId, limit: 20 },
    }),
    [channelId],
  )

  // -- Cancelling
  useEffect(() => {
    EventBus.on(Event.AttachmentUploadDidStop, (uri: string) => {
      const message = find(uploadMessages, (uploadMessage) =>
        uploadMessage.attachmentUriMap?.has(uri),
      ) as App.ChatMessage
      if (!message) return

      message.attachmentUriMap?.delete(uri)
      message.attachments = filter(
        message.attachments,
        (attachment) => attachment.content.url !== uri,
      )

      const updatedMessages: App.ChatMessage[] = []
      uploadMessages.forEach((uploadMessage) => {
        if (uploadMessage.id !== message.id) {
          updatedMessages.push(uploadMessage)
          return
        }

        if (message.attachments.length > 0) {
          updatedMessages.push(message)
        }
      })

      setUploadMessages(updatedMessages)
    })

    return () => {
      EventBus.off(Event.AttachmentUploadDidStop)
    }
  }, [uploadMessages])

  // -- Queries
  const { data: chatUserData } = useQuery(userQuery, {
    variables: { id: viewer?.id },
    skip: !viewer?.id,
  })

  const { data, networkStatus, fetchMore } = useQuery(mQuery.query, {
    variables: mQuery.variables,
    notifyOnNetworkStatusChange: true,
    fetchPolicy: 'network-only',
  })

  const chatUser: Api.ChatUser | undefined = chatUserData?.user
  const messagesData = data?.messages

  const loadingMore = networkStatus === NetworkStatus.fetchMore
  const cursor = messagesData?.cursor?.next

  const loadMore = useCallback(() => {
    if (!cursor || loadingMore) {
      return
    }

    fetchMore({
      variables: { cursor },
      // TODO: replace with "typePolicies"
      updateQuery: (prev: any, { fetchMoreResult }: any) => {
        const { rows: nextMessage, cursor: nextCursor } = fetchMoreResult.messages

        return merge({}, prev, {
          messages: {
            cursor: nextCursor.next,
            rows: concat(prev.messages.rows, nextMessage),
          },
        })
      },
    })
  }, [cursor, loadingMore, fetchMore])

  const messages = useMemo(
    () => [...uploadMessages, ...(data?.messages?.rows ?? [])],
    [data, uploadMessages],
  )

  // -- Mutations
  const [createMessage] = useMutation(createMessageMutation)

  const [editMessage] = useMutation(editMessageMutation)
  const [deleteMessage] = useMutation(deleteMessageMutation)

  const createMessageCallback = useCallback(
    async (content?: string, contentType?: ChatMessageContentType, replyToId?: string) => {
      // TODO: temp duplicate
      let attachments: any[] | undefined
      const firstLink = Utils.String.getFirstLink(content)
      if (firstLink) {
        attachments = [
          {
            kind: ChatAttachmentKind.Link,
            url: firstLink,
          },
        ]
      }
      // --
      await createMessage({
        variables: { channelId, content, contentType, replyToId, attachments },
      })
    },
    [channelId, createMessage],
  )

  // TODO: rename it back and put back all the functionality !!!
  const createMessageIncludingAttachmentCallback = useCallback(
    async (
      // TODO: need proper typing for arguments here
      content?: string,
      attachments?: any[],
      contentType?: ChatMessageContentType,
      replyToId?: string,
    ) => {
      const allAttachments = attachments ? [...attachments] : []
      const firstLink = Utils.String.getFirstLink(content)
      if (firstLink) {
        allAttachments?.push({
          kind: ChatAttachmentKind.Link,
          url: firstLink,
        })
      }

      await createMessage({
        variables: { channelId, content, attachments: allAttachments, contentType, replyToId },
      })
      setUploadMessages(removeLast)
    },
    [channelId, createMessage],
  )
  // --

  const editMessageCallback = useCallback(
    async (message: Api.ChatMessage, content?: string) => {
      await editMessage({ variables: { content, id: message.id } })
    },
    [editMessage],
  )

  const deleteMessageCallback = useCallback(
    async (id?: string) => {
      await deleteMessage({ variables: { id } })
    },
    [deleteMessage],
  )

  const sendAttachment = useCallback(
    (source: Source, mediaType: MediaType = 'mixed') => {
      if (!channelId || !chatUser) return

      ImagePickerCoordinator.start({
        source,
        onFinish: async ({ assets, didCancel }) => {
          if (!assets?.length || didCancel) return

          const attachments = assets.map((asset) => ({
            uri: asset.uri ?? '',
            // TODO: hotfix for attachment type for videos
            type: asset.duration !== undefined ? AttachmentType.Video : AttachmentType.Image,
            // --
          }))

          try {
            const message = constructChatMessage(channelId, chatUser, attachments)
            setUploadMessages((prev) => [message, ...prev])

            const signedFiles = await uploadAttachments(
              attachments,
              channelId,
              message.reportProgress,
            )
            if (!signedFiles.length) return

            await createMessageIncludingAttachmentCallback(
              undefined,
              signedFiles,
              ChatMessageContentType.Attachment,
            )
          } catch (error: any) {
            if (error.message === AppError.AttachmentSizeTooLarge) {
              showError({
                title: 'Error',
                message: Utils.Error.formatMessage(error.message, { size: ATTACHMENT_MAX_SIZE_MB }),
              })
              setUploadMessages(removeLast)
            }
          }
        },
        mediaType,
        selectionLimit: 0,
      })
    },
    [channelId, chatUser, createMessageIncludingAttachmentCallback],
  )

  // -- Subscriptions
  useSubscription(messageCreatedSubscription, {
    variables: { channelId },
    onSubscriptionData: ({ client, subscriptionData }) => {
      addMessage(client.cache, subscriptionData.data?.messageCreated, mQuery)
    },
  })

  useSubscription(messageUpdatedSubscription, {
    variables: { channelId },
    skip: !channelId,
    onSubscriptionData: ({ client, subscriptionData }) => {
      updateMessage(client.cache, subscriptionData.data?.messageEdited, mQuery)
    },
  })

  useSubscription(messageDeletedSubscription, {
    variables: { channelId },
    onSubscriptionData: ({ client, subscriptionData }) => {
      removeMessage(client.cache, subscriptionData.data?.messageDeleted, mQuery)
    },
  })

  return {
    cursor,
    messages,
    loadMore,
    loadingMore,
    createMessage: createMessageCallback,
    createMessageIncludingAttachment: createMessageIncludingAttachmentCallback,
    editMessage: editMessageCallback,
    deleteMessage: deleteMessageCallback,
    sendAttachment,
  }
}

export default MessageManager
export { useChannelMessages }
