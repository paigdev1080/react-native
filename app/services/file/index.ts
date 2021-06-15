import axios from 'axios'
import { decode } from 'base64-arraybuffer'
import FS from 'react-native-fs'

import generateAttachmentGetLink from 'graphql/mutations/generateAttachmentGetLink.graphql'
import generateAttachmentUploadLink from 'graphql/mutations/generateAttachmentUploadLink.graphql'

import Shared from 'services/shared'

import Utils from 'utils'

// TODO: temp implementation due to backend stupidity !!!
async function uploadFile(contentType, uri, file, channelId): Promise<string | undefined> {
  const client = Shared.getClient()
  const filename = Utils.String.uuidv4()
  let result

  try {
    const signResult = await client.mutate({
      mutation: generateAttachmentUploadLink,
      variables: {
        type: 'image',
        file: { name: filename, path: '', type: 'image/png' },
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
        type: 'image',
        fileName: newFilename,
        channelId,
      },
    })

    result = getLinkResult?.data?.generateAttachmentGetLink?.url
  } catch (error) {
    console.log('error', error)
  }

  console.log('url', result)

  return result
}

export { uploadFile }
