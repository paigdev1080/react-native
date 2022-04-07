import { COIN } from 'constants/wallet'

import { forPlatform } from 'services/picking'

export const ACCOUNT_DEACTIVATION_DAYS = 30

export const PASSWORD_MIN_LENGTH = 8
export const PASSWORD_MIN_NUMBER_COUNT = 1
export const PASSWORD_MIN_CHARACTER_COUNT = 1
export const PASSWORD_MIN_UPPERCASE_LETTER_COUNT = 1

export const LOGIN_MIN_LENGTH = 3
export const LOGIN_REGEX = new RegExp(`^[a-z\\d.]{${LOGIN_MIN_LENGTH},64}$`, 'i')

export const PIN_LENGTH = 6

export const USER_NICKNAME_MIN_LENGTH = 3

export const CHANNEL_NAME_MIN_LENGTH = 4
export const CHANNELS_QUERY_LIMIT = 20

export const CHAT_INPUT_MIN_HEIGHT = forPlatform({ ios: 17, android: 20.5 })
export const CHAT_INPUT_MAX_HEIGHT = forPlatform({ ios: 85, android: 104 })

export const CHAT_MEMBERS_LIMIT = 100

export const PASSWORD_PATTERN = `^(?=.*?([A-Z]){${PASSWORD_MIN_UPPERCASE_LETTER_COUNT}})(?=.*?([0-9]){${PASSWORD_MIN_NUMBER_COUNT}})(?=.*?([#?!@$%^&*_-]){${PASSWORD_MIN_CHARACTER_COUNT}}).{${PASSWORD_MIN_LENGTH},}$`

export const ATTACHMENT_MAX_SIZE_MB = 50

export enum OnboardingStep {
  Profile = 'profile',
  Guide = 'guide',
}

export enum ChatChannelKind {
  Direct = 'direct',
  Group = 'group',
  Broadcast = 'broadcast',
}

export enum ChatChannelVisibility {
  Private = 'private',
  Public = 'public',
}

export enum ChatMessageContentType {
  Attachment = 'attachment',
  Text = 'text',
}

export enum ChatMessageKind {
  User = 'user',
  System = 'system',
}

export enum ChatMessageSystemKind {
  ParticipantJoined = 'participantJoined',
  ParticipantLeft = 'participantLeft',
  ParticipantExpelled = 'participantExpelled',
  SendCrypto = 'sendCrypto',
  RequestCrypto = 'requestCrypto',
}

export enum RequestState {
  Pending = 'pending',
  Accepted = 'accepted',
  Declined = 'declined',
}

export enum Coin {
  Ethereum = 'ethereum',
  Bitcoin = 'bitcoin',
  Tron = 'tron',
  CAKE = 'CAKE',
  BNB = 'BNB',
  BEP20USDT = 'BEP20USDT',
}

export const COIN_SYMBOLS = {
  [COIN.bitcoin]: 'BTC',
  [COIN.ethereum]: 'ETH',
  [COIN.tron]: 'TRX',
  [COIN.usdt]: 'USDT',
  [COIN.cake]: 'CAKE',
}

export const ONBOARDING_STEP_LIST = [OnboardingStep.Profile]

export const TERMS_URL = 'https://app.sappchat.com/terms'
export const PRIVACY_URL = 'https://app.sappchat.com/privacy'

export const SUPPORT_EMAIL = 'support@sappchain.co'

export const APPSTORE_APP_ID = '1569053748'
export const GOOGLE_PACKAGE_NAME = 'com.sappchat'

export const TRUSTWALLET_APPSTORE_APP_URL =
  'https://apps.apple.com/us/app/trust-crypto-bitcoin-wallet/id1288339409'
export const TRUSTWALLET_GOOGLE_APP_URL =
  'https://play.google.com/store/apps/details?id=com.wallet.crypto.trustapp'

export const SYSTEM_FEE = 0.01

export const BSC_CHAIN_ID = 56

export const PANCAKE_SWAP_URL = 'https://pancakeswap.finance/'
export const BSC_SCAN_WALLET_ADDRESS_URL = 'https://bscscan.com/address/'
