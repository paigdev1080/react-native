import Secrets from 'react-native-config'
import VersionNumber from 'react-native-version-number'

declare const global: {
  HermesInternal: null | unknown
}

export default {
  isProduction: Secrets.IS_PRODUCTION === 'true',
  isHermesEnabled: global.HermesInternal != null,
  version: VersionNumber.appVersion,
  buildVersion: VersionNumber.buildVersion,
  bundleIdentifier: VersionNumber.bundleIdentifier,
}
