declare namespace Api {
  type Viewer = {
    id: string
    login: string
    profile: UserProfile
  }

  type User = {
    id: string
    login: string
    profile: UserProfile
    contact: Contact
    invite: Invite
  }

  type UserProfile = {
    statusMessage: string
    nickname: string

    avatar: {
      url: string

      xsmall?: ImageSize
      small?: ImageSize
      medium?: ImageSize
      large?: ImageSize
      xlarge?: ImageSize
    }
  }

  type ImageSize = {
    url?: string
  }

  type Invite = {
    id: string
    createdAt: string
    inviteToken: string
    invitedBy: User
  }

  type Contact = {
    id: string
    nickname: string
    phone: string
    user: User
  }
}
