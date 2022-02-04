import 'react-native-get-random-values'

import { customAlphabet } from 'nanoid/async'

import ServicesConfig from 'config/services'

// NOTE: https://zelark.github.io/nano-id-cc/
const generateInvitationToken = customAlphabet('abcdef1234567890', 24)

function invitationLink(token: string) {
  return `${ServicesConfig.linkingScheme.deep}://channel/${token}`
}

export default {
  generateInvitationToken,
  invitationLink,
}
