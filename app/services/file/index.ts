import axios from 'axios'
import { decode } from 'base64-arraybuffer'
import mime from 'mime'
import FS from 'react-native-fs'
import ImageResizer from 'react-native-image-resizer'

import generateAttachmentGetLink from 'graphql/mutations/generateAttachmentGetLink.graphql'
import generateAttachmentUploadLink from 'graphql/mutations/generateAttachmentUploadLink.graphql'

import { AttachmentType, ChatAttachmentKind } from 'constants/enums'

import Shared from 'services/shared'

import Utils from 'utils'

type AttachmentUri = string

export type Attachment = {
  type: AttachmentType
  uri: AttachmentUri
  meta?: any
}

export type SignedFile = {
  url: string
  kind: ChatAttachmentKind
  meta?: any
}

export type UploadProgress = {
  uri: AttachmentUri
  loaded: number
  total: number
}

const IMAGE_RESIZE_SIZE = 1000
const ATTACHMENT_KIND = {
  [AttachmentType.Image]: ChatAttachmentKind.Image,
  [AttachmentType.Video]: ChatAttachmentKind.Video,
  [AttachmentType.VoiceMessage]: ChatAttachmentKind.Audio,
}

async function uploadAttachments(
  attachments: Attachment[],
  channelId: string,
  onProgress?: (progress: UploadProgress) => void,
): Promise<SignedFile[]> {
  const client = Shared.getClient()
  const result: SignedFile[] = []

  await Utils.Promise.forEachPromise(attachments, async (attachment) => {
    const { type, uri } = attachment

    let actualURI = uri
    if (attachment.type === AttachmentType.Image) {
      const resized = await ImageResizer.createResizedImage(
        uri,
        IMAGE_RESIZE_SIZE,
        IMAGE_RESIZE_SIZE,
        'JPEG',
        100,
        0,
        undefined,
        false,
        {
          mode: 'cover',
          onlyScaleDown: true,
        },
      )
      actualURI = resized.uri
    }

    const contentType = mime.getType(actualURI)

    try {
      const uploadLinkResult = await client.mutate({
        mutation: generateAttachmentUploadLink,
        variables: {
          type,
          name: Utils.Files.filename(actualURI) ?? '',
          contentType,
          channelId,
        },
      })

      const signedUploadUrl: string | undefined =
        uploadLinkResult?.data?.generateAttachmentUploadLink?.url
      if (!signedUploadUrl) {
        return
      }

      const fileContent = await FS.readFile(actualURI, 'base64')
      await axios.put(signedUploadUrl, decode(fileContent), {
        onUploadProgress: (event) =>
          onProgress?.({
            uri,
            loaded: event.loaded,
            total: event.total,
          }),
      })

      const newFilename = Utils.Files.filename(signedUploadUrl)
      const getLinkResult = await client.mutate({
        mutation: generateAttachmentGetLink,
        variables: {
          type,
          name: newFilename,
          channelId,
        },
      })

      const contentUrl = getLinkResult?.data?.generateAttachmentGetLink?.url
      const attachmentKind = ATTACHMENT_KIND[type]
      if (!contentUrl || !attachmentKind) return

      result.push({
        url: contentUrl,
        kind: attachmentKind,
        meta: attachment.meta ? JSON.stringify(attachment.meta) : undefined,
      })
    } catch (error) {
      // eslint-disable-next-line no-console
      console.log('attachements upload error', error)
    }
  })

  return result
}

export { uploadAttachments }
