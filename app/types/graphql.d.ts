export = Api
export as namespace Api

declare namespace Api {
  interface Image {
    url: string

    xsmall?: ImageSize
    small?: ImageSize
    medium?: ImageSize
    large?: ImageSize
    xlarge?: ImageSize
  }
}

export type ImageSize = {
  url?: string
}

export type UserProfile = {
  firstName: string
  lastName: string

  avatar: {
    url: string

    xsmall?: ImageSize
    small?: ImageSize
    medium?: ImageSize
    large?: ImageSize
    xlarge?: ImageSize
  }
}

export type EmailCredential = {
  email: string
}

export type User = {
  id: string
  profile: UserProfile
  primaryEmailCredential: EmailCredential
  onboardingSteps: string[]
  onboardingCompleted: boolean
}
