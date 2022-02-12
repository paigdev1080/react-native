// eslint-disable-next-line max-classes-per-file
import { NotificationEvent } from 'constants/enums'
import { COIN, TW_COIN } from 'constants/wallet'

import { Attachment, UploadProgress } from 'services/file'

import Utils from 'utils'

declare global {
  declare namespace App {
    type Coin = typeof COIN[keyof typeof COIN]
    type TWCoin = typeof TW_COIN[keyof typeof TW_COIN]

    type Wallet = {
      id: string
      twId: TWCoin
      address: string
      coin: Coin
    }

    type File = {
      name?: string
      type?: string
      uri?: string
    }

    interface NotificationAdditionalData {
      event: NotificationEvent
      channelId?: string
    }

    interface ChannelCreateData {
      name: string
      description?: string
      fileURI?: string | null
      file?: App.File | null
      invitationToken?: string
    }

    class ChatAttachment extends Api.ChatAttachment {
      public isUpload?: boolean

      public uploadProgress?: number

      public progressUpdated?: (progress: number) => void
    }

    class ChatMessage extends Api.ChatMessage {
      public attachments: ChatAttachment[] | []

      public attachmentUriMap?: Map<string, ChatAttachment>

      public replyTo?: Api.ChatMessage

      public reportProgress?: (progress: UploadProgress) => void

      // TODO: useless ???
      constructor(channelId: string, user: Api.ChatUser, attachments?: Attachment[]) {
        super()

        const messageId = Utils.String.uuidv4()
        const uploadAttachments: App.ChatAttachment[] = []

        attachments?.forEach((attachment) => {
          const id = Utils.String.uuidv4()
          const chatAttachment = {
            id,
            content: {
              url: attachment.uri,
            },
            kind: ATTACHMENT_KIND[attachment.type],
            message: {
              id: messageId,
            },
            isUpload: true,
          }

          uploadAttachments.push(chatAttachment)
          this.attachmentUriMap.set(attachment.uri, id)
        })

        return {
          id: messageId,
          channelId,
          userId: user.id,
          user,
          contentType: 'ATTACHMENT',
          content: '',
          createdAt: DateTime.local().toISO(),
          transactionId: null,
          requestCryptoId: null,
          systemKind: null,
          read: false,
          edited: false,
          attachments: uploadAttachments,
        }
      }
    }
  }
}
