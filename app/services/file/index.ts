import axios from 'axios'
import { decode } from 'base64-arraybuffer'
import mime from 'mime'
import FS from 'react-native-fs'

import generateAttachmentGetLink from 'graphql/mutations/generateAttachmentGetLink.graphql'
import generateAttachmentUploadLink from 'graphql/mutations/generateAttachmentUploadLink.graphql'

import { AttachmentType, ChatAttachmentKind } from 'constants/enums'

import Shared from 'services/shared'

import Utils from 'utils'

type Attachment = {
  type: AttachmentType
  uri: string
  meta?: any
}

export type SignedFile = {
  url: string
  kind: ChatAttachmentKind
  meta?: any
}

const ATTACHMENT_KIND = {
  [AttachmentType.Image]: ChatAttachmentKind.Image,
  [AttachmentType.Video]: ChatAttachmentKind.Video,
  [AttachmentType.VoiceMessage]: ChatAttachmentKind.Audio,
}

async function uploadAttachments(
  attachments: Attachment[],
  channelId: string,
): Promise<SignedFile[]> {
  const client = Shared.getClient()
  const result: SignedFile[] = []

  await Utils.Promise.forEachPromise(attachments, async (attachment) => {
    const { type, uri } = attachment
    const contentType = mime.getType(uri)

    try {
      const uploadLinkResult = await client.mutate({
        mutation: generateAttachmentUploadLink,
        variables: {
          type,
          name: Utils.Files.filename(uri) ?? '',
          contentType,
          channelId,
        },
      })

      const signedUploadUrl: string | undefined =
        uploadLinkResult?.data?.generateAttachmentUploadLink?.url
      if (!signedUploadUrl) {
        return
      }

      const fileContent = await FS.readFile(uri, 'base64')
      await axios.put(signedUploadUrl, decode(fileContent))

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
      //
    }
  })

  return result
}

export { uploadAttachments }
