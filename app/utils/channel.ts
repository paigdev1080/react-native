import ServicesConfig from 'config/services'

function invitationLink(token: string) {
  return `${ServicesConfig.linkingScheme.deep}://channel/${token}`
}

export default {
  invitationLink,
}
