import ServicesConfig from 'config/services'

function isUniversalLink(url: string) {
  return url.startsWith(ServicesConfig.linkingPrefixes[0])
}

function replaceUniversalLinkWithDeep(url: string) {
  return url.replace(
    `${ServicesConfig.linkingPrefixes[0]}/`,
    `${ServicesConfig.linkingScheme.deep}://`,
  )
}

export default { isUniversalLink, replaceUniversalLinkWithDeep }
