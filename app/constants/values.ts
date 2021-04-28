export const PASSWORD_MIN_LENGTH = 8
export const PASSWORD_MIN_NUMBER_COUNT = 1
export const PASSWORD_MIN_CHARACTER_COUNT = 1
export const PASSWORD_MIN_UPPERCASE_LETTER_COUNT = 1

export const CHAT_INPUT_MIN_HEIGHT = 17
export const CHAT_INPUT_MAX_HEIGHT = 85

export const PASSWORD_PATTERN = `^(?=.*?([A-Z]){${PASSWORD_MIN_UPPERCASE_LETTER_COUNT}})(?=.*?([0-9]){${PASSWORD_MIN_NUMBER_COUNT}})(?=.*?([#?!@$%^&*_-]){${PASSWORD_MIN_CHARACTER_COUNT}}).{${PASSWORD_MIN_LENGTH},}$`

export enum OnboardingStep {
  Profile = 'profile',
}

export enum ChatKind {
  Direct = 'DIRECT',
  Group = 'GROUP',
}

export const ONBOARDING_STEP_LIST = [OnboardingStep.Profile]
