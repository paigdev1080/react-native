import Secrets from 'react-native-config'

const httpProtocol = Secrets.API_SSL_ENABLED === 'true' ? 'https' : 'http'
const wsProtocol = Secrets.API_SSL_ENABLED === 'true' ? 'wss' : 'ws'

const api = {
  mainRequestUrl: `${httpProtocol}://${Secrets.API_MAIN_URL}`,
  mainSubscriptionUrl: `${wsProtocol}://${Secrets.API_MAIN_URL}`,
  chatRequestUrl: `${httpProtocol}://${Secrets.API_CHAT_URL}`,
  chatSubscriptionUrl: `${wsProtocol}://${Secrets.API_CHAT_URL}`,
}

const app = {
  url: `${httpProtocol}://${Secrets.APP_URL}`,
}

const linkingScheme = {
  deep: Secrets.LINKING_DEEP_SCHEME,
  universal: Secrets.LINKING_UNIVERSAL_SCHEME,
  wallet: 'trust',
}

const linkingPrefixes = [
  `${Secrets.LINKING_UNIVERSAL_SCHEME}://${Secrets.LINKING_UNIVERSAL_HOST}`,
  `${Secrets.LINKING_DEEP_SCHEME}://`,
]

const oneSignal = {
  appId: Secrets.ONE_SIGNAL_APP_ID,
}

const giphy = {
  apiKey: Secrets.GIPHY_API_KEY,
}

const sentry = {
  dsn: Secrets.SENTRY_DSN,
}

const walletConnect = {
  defiFeeWalletAddress: Secrets.DEFI_FEE_WALLET_ADDRESS,
}

export default {
  api,
  app,
  giphy,
  linkingScheme,
  linkingPrefixes,
  oneSignal,
  sentry,
  walletConnect,
}
