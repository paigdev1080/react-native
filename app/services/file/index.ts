import axios from 'axios'
import { decode } from 'base64-arraybuffer'
import mime from 'mime'
import FS from 'react-native-fs'

import generateAttachmentGetLink from 'graphql/mutations/generateAttachmentGetLink.graphql'
import generateAttachmentUploadLink from 'graphql/mutations/generateAttachmentUploadLink.graphql'

import Shared from 'services/shared'

import Utils from 'utils'

enum AttachmentType {
  VoiceMessage = 'voiceMessage',
  Image = 'image',
  Video = 'video',
}

enum AttachmentKind {
  Image = 'IMAGE',
  Video = 'VIDEO',
  Audio = 'AUDIO',
}

type UploadFileType = {
  uri: string
  type?: string
}

export type SignFileType = {
  url: string
  kind: AttachmentKind
}

// TODO: temp implementation due to backend stupidity !!!
async function uploadFiles(files: UploadFileType[], channelId: string): Promise<SignFileType[]> {
  const getAttachmentInfo = (type, typeRes) => {
    // incorrect naming "typeRes"
    const matched = type.match(/image|video|audio/)
    switch (matched && matched[0]) {
      case 'image':
        return typeRes ? AttachmentType.Image : AttachmentKind.Image
      case 'video':
        return typeRes ? AttachmentType.Video : AttachmentKind.Video
      case 'audio':
        return typeRes ? AttachmentType.VoiceMessage : AttachmentKind.Audio
      default:
        return undefined
    }
  }

  const client = Shared.getClient()

  const results: SignFileType[] = []

  for (const file of files) {
    const { type, uri } = file
    const fileName = Utils.String.uuidv4()
    const fileType = type || mime.getType(uri)

    try {
      const attachmentType = getAttachmentInfo(fileType, true)

      const signResult = await client.mutate({
        mutation: generateAttachmentUploadLink,
        variables: {
          type: attachmentType,
          name: fileName,
          contentType: fileType,
          channelId,
        },
      })

      const signedUrl = signResult?.data?.generateAttachmentUploadLink.url
      const fileContent = await FS.readFile(uri, 'base64')
      await axios.put(signedUrl, decode(fileContent))

      const newFilename = signedUrl.split('/').pop().split('?')[0]
      const getLinkResult = await client.mutate({
        mutation: generateAttachmentGetLink,
        variables: {
          type: attachmentType,
          name: newFilename,
          channelId,
        },
      })

      const attachmentKind = getAttachmentInfo(fileType, false)
      const resultLink = getLinkResult?.data?.generateAttachmentGetLink?.url

      if (attachmentKind && resultLink) {
        results.push({
          url: resultLink,
          kind: attachmentKind,
        })
      }
    } catch (error) {
      console.log('error', error)
    }
  }

  return results
}

export { uploadFiles }
