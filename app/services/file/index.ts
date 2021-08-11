import { Platform } from 'react-native'
import getPath from '@flyerhq/react-native-android-uri-path'
import axios, { CancelTokenSource } from 'axios'
import { decode } from 'base64-arraybuffer'
import mime from 'mime'
import FS from 'react-native-fs'
import ImageResizer from 'react-native-image-resizer'

import startsWith from 'lodash/startsWith'
import toNumber from 'lodash/toNumber'

import generateAttachmentGetLink from 'graphql/mutations/generateAttachmentGetLink.graphql'
import generateAttachmentUploadLink from 'graphql/mutations/generateAttachmentUploadLink.graphql'

import { AttachmentType, ChatAttachmentKind, Event } from 'constants/enums'
import { AppError } from 'constants/errors'
import { ATTACHMENT_MAX_SIZE_MB } from 'constants/values'

import EventBus from 'services/eventBus'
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
const CONTENT_TYPES = {
  [AttachmentType.Image]: 'image/jpeg',
  [AttachmentType.Video]: 'video/mp4',
  [AttachmentType.VoiceMessage]: 'audio/mpeg',
}

const cancelTokenSources = new Map<string, CancelTokenSource>()

EventBus.on(Event.AttachmentUploadStop, (uri?: string) => {
  if (!uri) return

  const source = cancelTokenSources.get(uri)

  source?.cancel()
  EventBus.trigger(Event.AttachmentUploadDidStop, uri)
})

// TODO: not quite sure how it works. but it works
async function uploadAttachments(
  attachments: Attachment[],
  channelId: string,
  onProgress?: (progress: UploadProgress) => void,
): Promise<SignedFile[]> {
  const client = Shared.getClient()
  const result: SignedFile[] = []

  const promises = attachments.map(async (attachment) => {
    const { type, uri } = attachment

    let actualURI = uri

    // TODO: move to Image Picker coordinator so response is unified
    if (Platform.OS === 'android') {
      const absolutePath = getPath(actualURI)
      actualURI = startsWith(absolutePath, 'file://') ? absolutePath : `file://${absolutePath}`
    }
    // --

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

    const contentType = mime.getType(actualURI) || CONTENT_TYPES[type]

    const stat = await FS.stat(actualURI)
    const sizeNumber = toNumber(stat.size)
    if (!sizeNumber || sizeNumber / 1024 ** 2 >= ATTACHMENT_MAX_SIZE_MB) {
      throw new Error(AppError.AttachmentSizeTooLarge)
    }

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

    const cancelTokenSource = axios.CancelToken.source()
    cancelTokenSources.set(uri, cancelTokenSource)

    const fileContent = await FS.readFile(actualURI, 'base64')
    await axios.put(signedUploadUrl, decode(fileContent), {
      onUploadProgress: (event) =>
        onProgress?.({
          uri,
          loaded: event.loaded,
          total: event.total,
        }),
      cancelToken: cancelTokenSource.token,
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

    cancelTokenSources.delete(uri)

    const contentUrl = getLinkResult?.data?.generateAttachmentGetLink?.url
    const attachmentKind = ATTACHMENT_KIND[type]
    if (!contentUrl || !attachmentKind) return

    result.push({
      url: contentUrl,
      kind: attachmentKind,
      meta: attachment.meta ? JSON.stringify(attachment.meta) : undefined,
    })
  })

  await Utils.Promise.forEachPromise(promises, (p) => p)

  // await Utils.Promise.forEachPromise(attachments, async (attachment) => {
  //   const { type, uri } = attachment
  //
  //   let actualURI = uri
  //   if (attachment.type === AttachmentType.Image) {
  //     const resized = await ImageResizer.createResizedImage(
  //       uri,
  //       IMAGE_RESIZE_SIZE,
  //       IMAGE_RESIZE_SIZE,
  //       'JPEG',
  //       100,
  //       0,
  //       undefined,
  //       false,
  //       {
  //         mode: 'cover',
  //         onlyScaleDown: true,
  //       },
  //     )
  //     actualURI = resized.uri
  //   }
  //
  //   const contentType = mime.getType(actualURI)
  //
  //   try {
  //     const uploadLinkResult = await client.mutate({
  //       mutation: generateAttachmentUploadLink,
  //       variables: {
  //         type,
  //         name: Utils.Files.filename(actualURI) ?? '',
  //         contentType,
  //         channelId,
  //       },
  //     })
  //
  //     const signedUploadUrl: string | undefined =
  //       uploadLinkResult?.data?.generateAttachmentUploadLink?.url
  //     if (!signedUploadUrl) {
  //       return
  //     }
  //
  //     const cancelTokenSource = axios.CancelToken.source()
  //     cancelTokenSources.set(uri, cancelTokenSource)
  //
  //     const fileContent = await FS.readFile(actualURI, 'base64')
  //     await axios.put(signedUploadUrl, decode(fileContent), {
  //       onUploadProgress: (event) =>
  //         onProgress?.({
  //           uri,
  //           loaded: event.loaded,
  //           total: event.total,
  //         }),
  //       cancelToken: cancelTokenSource.token,
  //     })
  //
  //     const newFilename = Utils.Files.filename(signedUploadUrl)
  //     const getLinkResult = await client.mutate({
  //       mutation: generateAttachmentGetLink,
  //       variables: {
  //         type,
  //         name: newFilename,
  //         channelId,
  //       },
  //     })
  //
  //     cancelTokenSources.delete(uri)
  //
  //     const contentUrl = getLinkResult?.data?.generateAttachmentGetLink?.url
  //     const attachmentKind = ATTACHMENT_KIND[type]
  //     if (!contentUrl || !attachmentKind) return
  //
  //     result.push({
  //       url: contentUrl,
  //       kind: attachmentKind,
  //       meta: attachment.meta ? JSON.stringify(attachment.meta) : undefined,
  //     })
  //   } catch (error) {
  //     // eslint-disable-next-line no-console
  //     console.log('attachements upload error', error)
  //   }
  // })

  return result
}

export { uploadAttachments }
