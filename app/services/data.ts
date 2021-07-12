import { Platform } from 'react-native'
import axios from 'axios'
import FS from 'react-native-fs'
import useSWR from 'swr'

import { ChatAttachmentKind } from 'constants/enums'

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

    const response = await axios.get(attachment.content.url, { responseType: 'arraybuffer' })
    // eslint-disable-next-line no-underscore-dangle
    if (!response?.request?._response) return undefined

    const filename = attachmentFilename(attachment)
    // eslint-disable-next-line no-underscore-dangle
    await FS.writeFile(filename, response.request._response, 'base64')

    return filename
  }
}

function useAttachmentContent(attachment?: Api.ChatAttachment) {
  const { data } = useSWR(attachment ? attachmentKey(attachment) : null, fetcher(attachment))

  return data
}

export { useAttachmentContent }
