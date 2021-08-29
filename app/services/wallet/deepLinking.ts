import { Alert, Linking } from 'react-native'

import { COIN, TW_COIN } from 'constants/wallet'

const TRUSTWALLET_URL = 'https://link.trustwallet.com'

// TODO: remove old API and rename this
async function isInstalled() {
  const installed = Linking.canOpenURL(TRUSTWALLET_URL)

  if (!installed) {
    Alert.alert('Error', 'Trust Wallet is not installed')
  }

  return installed
}

async function openCoin(coin: App.Coin) {
  const installed = await isInstalled()
  if (!installed) return

  console.log('coin')
}

export default { isInstalled, openCoin }
