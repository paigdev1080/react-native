import 'react-native-get-random-values'

import { customAlphabet } from 'nanoid/async'

import ServicesConfig from 'config/services'

import { DeepRoutes } from 'constants/navigation'

// NOTE: https://zelark.github.io/nano-id-cc/
const generateInvitationToken = customAlphabet('abcdef1234567890', 24)

function invitationDeepLink(token: string) {
  return `${ServicesConfig.linkingScheme.deep}://${DeepRoutes.ChannelToken}/${token}`
}

function invitationUniversalLink(token: string) {
  return `${ServicesConfig.linkingPrefixes[0]}/${DeepRoutes.ChannelToken}/${token}`
}

export default {
  generateInvitationToken,
  invitationDeepLink,
  invitationUniversalLink,
}
