import Secrets from 'react-native-config'

const httpProtocol = Secrets.API_SSL_ENABLED === 'true' ? 'https' : 'http'
const wsProtocol = Secrets.API_SSL_ENABLED === 'true' ? 'wss' : 'ws'

const api = {
  mainRequestUrl: `${httpProtocol}://${Secrets.API_MAIN_URL}`,
  mainSubscriptionUrl: `${wsProtocol}://${Secrets.API_MAIN_URL}`,
}

const app = {
  url: `${httpProtocol}://${Secrets.APP_URL}`,
}

const linkingPrefixes = [
  `${Secrets.LINKING_UNIVERSAL_SCHEME}://${Secrets.LINKING_UNIVERSAL_HOST}`,
  `${Secrets.LINKING_DEEP_SCHEME}://`,
]

export default {
  api,
  app,
  linkingPrefixes,
}
