import { useMemo } from 'react'
import { Platform } from 'react-native'
import axios from 'axios'
import FS from 'react-native-fs'
import useSWR from 'swr'

import { ChatAttachmentKind } from 'constants/enums'

function shouldCache(attachment?: Api.ChatAttachment) {
  return (
    attachment?.kind === ChatAttachmentKind.Image || attachment?.kind === ChatAttachmentKind.Video
  )
}

function attachmentKey(attachment: Api.ChatAttachment) {
  return `attachment_${attachment.id}`
}

function attachmentFilename(attachment: Api.ChatAttachment) {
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

function fetcher(attachment?: Api.ChatAttachment) {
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

    return filename
  }
}

function useAttachmentContent(attachment?: Api.ChatAttachment) {
  const { data } = useSWR(
    attachment && shouldCache(attachment) ? attachmentKey(attachment) : null,
    fetcher(attachment),
  )

  return useMemo(() => (shouldCache(attachment) ? data : attachment?.content?.url), [
    attachment,
    data,
  ])
}

export { useAttachmentContent }
