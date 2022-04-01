import { ChatAttachmentKind } from 'constants/enums'
import {
  ChatChannelKind,
  ChatMessageContentType,
  ChatMessageKind,
  ChatMessageSystemKind,
  Coin,
} from 'constants/values'

declare global {
  declare namespace Api {
    type Cursored<T> = {
      cursor: {
        hasNext: boolean
        hasPrevious: boolean
        next: string
        previous: string
      }
      rows: T[]
    }

    interface ChatMessage {
      id: string
      channelId: string
      userId: string
      replyToId: string | null
      transactionId: string | null
      requestCryptoId: string | null
      kind: ChatMessageKind
      systemKind: ChatMessageSystemKind | null
      content: string | null
      contentType: ChatMessageContentType
      createdAt: string
      updatedAt: string
      edited: boolean
      read: boolean
      replyTo: ChatMessage | null
      attachments: ChatAttachment[]
      channel: ChatChannel | null
      user: ChatUser | null
      forwardHeader: ForwardHeader | null
      replyHeader: ReplyHeader
    }

    interface ChatAttachment {
      id: string
      kind: ChatAttachmentKind
      meta?: any
      content: {
        url: string
        description?: string
        imageUrl?: string
        siteName?: string
        title?: string
      }
      message: ChatMessage

      // Client-side fields
      isUpload?: boolean
      progressUpdated?: (progress: number) => void
    }
    interface ReplyHeader {
      replyToAttachmentId: string | null
    }
    interface ForwardHeader {
      originalMessageId: string
      originalChannelId: string
      originalChannelKind: ChatChannelKind
      originalChannelName: string | null
      originalAuthorId: string
      originalAuthorName: string | null
    }

    type Viewer = {
      id: string
      login: string
      state: string
      hasMemo: boolean
      profile: UserProfile
      onboardingCompleted: boolean
      deactivationAt?: string
      contact: { nickname: string }
      wallets?: Wallet[]
    }

    type User = {
      __typename: 'User'
      id: string
      login: string
      profile: UserProfile
      contact?: Contact
      invite?: Invite
      wallets?: Wallet[]
    }

    type UserProfile = {
      userId: string
      nickname: string | null
      statusMessage: string

      firstName?: string
      lastName?: string

      avatar?: {
        url: string

        xsmall?: ImageSize
        small?: ImageSize
        medium?: ImageSize
        large?: ImageSize
        xlarge?: ImageSize
      }

      background?: {
        url: string

        xsmall?: ImageSize
        small?: ImageSize
        medium?: ImageSize
        large?: ImageSize
        xlarge?: ImageSize
      }
    }

    type ChatInvitationToken = {
      id: string
      token: string
      createAt: string
      updatedAt: string
    }

    type ImageSize = {
      url?: string
    }

    type Invite = {
      __typename: 'Invite'
      id: string
      createdAt: string
      inviteToken: string
      invitedBy: User
    }

    type Contact = {
      __typename: 'Contact'
      id: string
      blockedAt: string | null
      nickname: string | null
      user: User
    }

    type ChatChannel = {
      __typename: 'ChatChannel'
      id: string
      creatorId: string
      name: string
      description?: string
      kind: 'direct' | 'group' | 'broadcast'
      createdAt: string
      hasUnreadMessages: boolean
      unreadCount: number
      participantsCount: number
      participants: ChatParticipant[]
      lastMessage: ChatMessage | null
      lastReadAt: string
      muted: boolean
      invitationToken?: ChatInvitationToken
      isParticipant: boolean

      avatar?: {
        url: string

        xsmall?: ChatImageSize
        small?: ChatImageSize
        medium?: ChatImageSize
        large?: ChatImageSize
        xlarge?: ChatImageSize
      }
    }

    type ChatUser = {
      __typename: 'ChatUser'
      id: string
      login: string
      online: boolean
      contact: { nickname: string }
      profile: ChatUserProfile
    }

    type ChatUserProfile = {
      __typename: 'ChatUserProfile'
      nickname: string
      statusMessage: string

      avatar?: {
        url: string

        xsmall?: ChatImageSize
        small?: ChatImageSize
        medium?: ChatImageSize
        large?: ChatImageSize
        xlarge?: ChatImageSize
      }
    }

    type ChatParticipant = {
      __typename: 'ChatParticipant'
      id: string
      admin: boolean
      user: ChatUser
    }

    type ChatExpelledUser = {
      __typename: 'ChatExpelledUser'
      id: string
      userId: string
      reason?: string
      channel?: ChatChannel
      user?: ChatUser
    }

    type ChatContact = {
      __typename: 'Contact'
      id: string
      blockedAt: string | null
      nickname: string | null
    }

    type ChatUnreadCounter = {
      __typename: 'ChatUnreadCounter'
      channelId: string
      hasUnreadMessages: boolean
      unreadCount: number
    }

    type ChatImageSize = {
      url?: string
    }

    type Wallet = {
      __typename: 'Wallet'
      id: string
      userId: string
      address: string
      coin: Coin
      twId?: string
      user?: User
    }

    type Transaction = {
      __typename: 'Transaction'
      id: string
      fromUserId: string
      fromUser: User
      toUserId: string
      toUser: User
      hash: string
      coin: Coin
      amount: number
      toAddress?: string
      fromAddress?: string
      createdAt: string
    }

    type Request = {
      __typename: 'Request'
      id: string
      fromUserId: string
      fromUser: User
      toUserId: string
      toUser: User
      hash: string
      coin: Coin
      amount: number
      state: 'pending' | 'accepted' | 'declined'
      transactionsId?: string
      toAddress?: string
      fromAddress?: string
      createdAt: string
    }
  }
}
