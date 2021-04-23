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
}
