import axios from 'axios'
import { decode } from 'base64-arraybuffer'
import FS from 'react-native-fs'

import generateAttachmentUploadLink from 'graphql/mutations/generateAttachmentUploadLink.graphql'

import Shared from 'services/shared'

const uploadFile = async (contentType, uri, file, channelId) => {
  const client = Shared.getClient()

  const signResult = await client.mutate({
    mutation: generateAttachmentUploadLink,
    variables: { type: contentType, file: { ...file, path: uri }, channelId },
  })

  const signedUrl = signResult?.data?.generateAttachmentUploadLink.url

  const decodedAttachment = await FS.readFile(uri, 'base64')

  await axios.put(signedUrl, decode(decodedAttachment))

  return signedUrl
}

export { uploadFile }
