import axios from 'axios'
import { decode } from 'base64-arraybuffer'
import FS from 'react-native-fs'

import generateAttachmentGetLink from 'graphql/mutations/generateAttachmentGetLink.graphql'
import generateAttachmentUploadLink from 'graphql/mutations/generateAttachmentUploadLink.graphql'

import Shared from 'services/shared'

async function uploadFile(contentType, uri, file, channelId): Promise<string | undefined> {
  const client = Shared.getClient()
  let result

  try {
    const signResult = await client.mutate({
      mutation: generateAttachmentUploadLink,
      variables: {
        type: 'image',
        contentType: file.type,
        name: file.name,
        channelId,
      },
    })

    const signedUrl = signResult?.data?.generateAttachmentUploadLink.url
    const fileContent = await FS.readFile(uri, 'base64')

    await axios.put(signedUrl, decode(fileContent))

    // TODO: use URL here
    const newFilename = signedUrl.split('/').pop().split('?')[0]
    const getLinkResult = await client.mutate({
      mutation: generateAttachmentGetLink,
      variables: {
        type: 'image',
        name: newFilename,
        channelId,
      },
    })

    result = getLinkResult?.data?.generateAttachmentGetLink?.url
  } catch (error) {
    console.log('upload error', error)
  }

  console.log('url', result)

  return result
}

export { uploadFile }
