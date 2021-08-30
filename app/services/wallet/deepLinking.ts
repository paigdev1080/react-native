import { Alert, Linking } from 'react-native'

import { TW_COIN } from 'constants/wallet'

const TRUSTWALLET_URL = 'https://link.trustwallet.com'

// TODO: remove old API and rename this
async function isInstalled() {
  const installed = Linking.canOpenURL(TRUSTWALLET_URL)

  // TODO: quick intercept. remove and refactor later
  if (!installed) {
    Alert.alert('Error', 'Trust Wallet is not installed')
  }

  return installed
}

async function openCoin(coin: App.Coin) {
  const twCoin = TW_COIN[coin]
  const installed = await isInstalled()
  if (!twCoin || !installed) return

  await Linking.openURL(`${TRUSTWALLET_URL}/open_coin?asset=c${twCoin}`)
}

async function sendPayment(coin: App.Coin, address: string, amount: number) {
  const twCoin = TW_COIN[coin]
  const installed = await isInstalled()
  if (!twCoin || !installed) return

  const url = `${TRUSTWALLET_URL}/send?asset=c${twCoin}&address=${address}&amount=${amount}`
  await Linking.openURL(url)
}

export default { isInstalled, openCoin, sendPayment }
