import { Alert, Linking } from 'react-native'

import { TW_COIN } from 'constants/wallet'

const TRUSTWALLET_URL = 'https://link.trustwallet.com'

// TODO: remove old API and rename this
function presentNotInstalledError() {
  Alert.alert('Error', 'Trust Wallet is not installed')
}

async function isInstalled() {
  return Linking.canOpenURL(TRUSTWALLET_URL)
}

async function openCoin(coin: App.Coin) {
  const installed = await isInstalled()
  if (!installed) {
    presentNotInstalledError()
    return
  }

  const twCoin = TW_COIN[coin]
  if (!twCoin) return

  await Linking.openURL(`${TRUSTWALLET_URL}/open_coin?asset=c${twCoin}`)
}

async function sendPayment(coin: App.Coin, address: string, amount: number) {
  const installed = await isInstalled()
  if (!installed) {
    presentNotInstalledError()
    return
  }

  const twCoin = TW_COIN[coin]
  if (!twCoin) return

  const url = `${TRUSTWALLET_URL}/send?asset=c${twCoin}&address=${address}&amount=${amount}`
  await Linking.openURL(url)
}

export default { isInstalled, openCoin, sendPayment }
