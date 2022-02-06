import { ApolloCache } from '@apollo/client'
import { DateTime } from 'luxon'

import concat from 'lodash/concat'
import filter from 'lodash/filter'
import map from 'lodash/map'
import slice from 'lodash/slice'

import { AttachmentType, ChatAttachmentKind } from 'constants/enums'

import { Attachment, UploadProgress } from 'services/file'

import Utils from 'utils'

const ATTACHMENT_KIND = {
  [AttachmentType.Image]: ChatAttachmentKind.Image,
  [AttachmentType.Video]: ChatAttachmentKind.Video,
  [AttachmentType.VoiceMessage]: ChatAttachmentKind.Audio,
}

function removeLast<T>(array: T[]): T[] {
  return slice(array, 0, Math.max(array.length - 1, 0))
}

function addMessage(cache: ApolloCache<any>, message: Api.ChatMessage, query: any) {
  const data: any = cache.readQuery(query)
  if (!data) {
    return
  }

  try {
    const messages = concat(message, data.messages.rows)
    cache.writeQuery({
      ...query,
      data: {
        messages: {
          ...data.messages,
          rows: messages,
        },
      },
    })
  } catch {
    //
  }
}

// TODO: not really a chat message here
function removeMessage(cache: ApolloCache<any>, message: Api.ChatMessage, query: any) {
  const data: any = cache.readQuery(query)
  if (!data) {
    return
  }

  const messages = filter(data.messages.rows, ({ id }) => id !== message.id)
  cache.writeQuery({ ...query, data: { messages: { ...data.messages, rows: messages } } })
}

// TODO: incorrect typings
function updateMessage(cache: ApolloCache<any>, message: Api.ChatMessage, query: any) {
  if (!message?.id) return

  const data: any = cache.readQuery(query)
  if (!data) {
    return
  }

  const messages = map(data.messages.rows, (messageItem) =>
    messageItem.id === message.id ? message : messageItem,
  )
  cache.writeQuery({ ...query, data: { messages: { ...data.messages, messages } } })
}

function constructChatMessage(
  channelId: string,
  user: Api.ChatUser,
  attachments?: Attachment[],
): App.ChatMessage {
  const messageId = Utils.String.uuidv4()

  const message = {
    id: messageId,
    channelId,
    userId: user.id,
    user,
    contentType: 'attachment',
    content: '',
    createdAt: DateTime.local().toISO(),
    transactionId: null,
    requestCryptoId: null,
    systemKind: null,
    read: false,
    edited: false,
    attachments: [],
  } as App.ChatMessage

  message.attachmentUriMap = new Map<string, App.ChatAttachment>()

  const uploadAttachments: App.ChatAttachment[] = []
  attachments?.forEach((attachment) => {
    const id = Utils.String.uuidv4()
    const chatAttachment = {
      id,
      content: {
        url: attachment.uri,
      },
      kind: ATTACHMENT_KIND[attachment.type],
      message: {
        id: messageId,
        userId: user.id,
      },
      isUpload: true,
    } as App.ChatAttachment

    uploadAttachments.push(chatAttachment)
    message.attachmentUriMap?.set(attachment.uri, chatAttachment)
  })

  message.attachments = uploadAttachments
  message.reportProgress = (progress: UploadProgress) => {
    const progressValue = !progress.total ? 0 : (progress.loaded / progress.total) * 100
    message.attachmentUriMap?.get(progress.uri)?.progressUpdated?.(progressValue)
  }

  return message
}

export { removeLast, addMessage, removeMessage, updateMessage, constructChatMessage }
