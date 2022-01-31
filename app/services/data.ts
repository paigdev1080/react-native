import { useMemo } from 'react'
import { Platform } from 'react-native'
import axios from 'axios'
import FS from 'react-native-fs'
import useSWR from 'swr'

import deleteAttachmentMutation from 'graphql/mutations/chat/deleteAttachment.graphql'
import messageQuery from 'graphql/queries/chat/message.graphql'
import ChatAttachmentUpdater from 'graphql/updaters/chatAttachment'

import { ChatAttachmentKind } from 'constants/enums'

import Shared from 'services/shared'

function shouldCache(attachment?: App.ChatAttachment) {
  return (
    !attachment?.isUpload &&
    (attachment?.kind === ChatAttachmentKind.Image || attachment?.kind === ChatAttachmentKind.Video)
  )
}

function attachmentKey(attachment: App.ChatAttachment) {
  return `attachment_${attachment.id}`
}

function attachmentFilename(attachment: App.ChatAttachment) {
  const key = attachmentKey(attachment)
  let extension = ''
  switch (attachment.kind) {
    case ChatAttachmentKind.Video:
      extension = '.mp4'
      break
    case ChatAttachmentKind.Image:
      extension = '.jpg'
      break
    default:
      break
  }

  return Platform.select({
    android: `${FS.TemporaryDirectoryPath}/${key}${extension}`,
    default: `${FS.TemporaryDirectoryPath}${key}${extension}`,
  })
}

function fetcher(attachment?: App.ChatAttachment) {
  return async function fetch() {
    if (!attachment) return undefined

    const filename = attachmentFilename(attachment)
    const exists = await FS.exists(filename)

    if (!exists) {
      const response = await axios.get(attachment.content.url, { responseType: 'arraybuffer' })
      // eslint-disable-next-line no-underscore-dangle
      if (!response?.request?._response) return undefined

      // eslint-disable-next-line no-underscore-dangle
      await FS.write(filename, response.request._response, 0, 'base64')
    }

    return attachment?.kind === ChatAttachmentKind.Image ? `file://${filename}` : filename
  }
}

function useAttachmentContent(attachment?: App.ChatAttachment) {
  const { data } = useSWR(
    attachment && shouldCache(attachment) ? attachmentKey(attachment) : null,
    fetcher(attachment),
  )

  return useMemo(() => (shouldCache(attachment) ? data : attachment?.content?.url), [
    attachment,
    data,
  ])
}

async function deleteAttachment(attachment: App.ChatAttachment) {
  const client = Shared.getClient()
  const messageId = attachment.message.id

  await client.mutate({
    mutation: deleteAttachmentMutation,
    variables: { id: attachment.id },
    update: ChatAttachmentUpdater.evict(attachment.id),
  })

  await client.query({
    query: messageQuery,
    variables: { id: messageId },
    fetchPolicy: 'network-only',
  })
}

export { deleteAttachment, useAttachmentContent }
