import React, { useEffect, useState } from 'react'
import { ApolloProvider } from '@apollo/client'
import AsyncStorage from '@react-native-async-storage/async-storage'
import * as Sentry from '@sentry/react-native'
import { RenderQrcodeModalProps, withWalletConnect } from '@walletconnect/react-native-dapp'
import { isBrowser, isMobile, isNode } from '@walletconnect/utils'
import { initialWindowMetrics, SafeAreaProvider } from 'react-native-safe-area-context'
import SplashScreen from 'react-native-splash-screen'
import { StoreContext } from 'storeon/react'

import Config from 'config/services'

import createApi from 'services/api'
import createClient from 'services/apollo'
import { initialize as initializeCryptography } from 'services/cryptography'
import { getLocale, isLocaleSupported, setup } from 'services/i18n'
import Shared from 'services/shared'
import createStore from 'services/store'
import { selectLocale } from 'services/store/i18n'
import { notifyLinks, selectAccessToken } from 'services/store/session'

import Navigation from 'navigation'

initializeCryptography()
const store = createStore()

const { client, persistor } = createClient()
Shared.setApi(createApi())
Shared.setClient(client)

function App() {
  const [rehydrated, setRehydrated] = useState(false)

  useEffect(() => {
    console.log('is browser', isBrowser(), isNode(), isMobile())
    Sentry.init({ dsn: Config.sentry.dsn })
  }, [])

  useEffect(() => {
    ;(async () => {
      await persistor()

      // NOTE: Stored locale may not be supported anymore. Reset it to default one
      const locale = selectLocale()
      const supportedLocale = getLocale()

      // TODO: dirty hack, Apollo client should be initialized AFTER rehydration
      notifyLinks(selectAccessToken())

      setup(locale && isLocaleSupported(locale) ? locale : supportedLocale)
      setRehydrated(true)
      SplashScreen.hide()
    })()
  }, [])

  if (!store || !client || !rehydrated) return null

  return (
    <ApolloProvider client={client}>
      <StoreContext.Provider value={store}>
        <SafeAreaProvider initialMetrics={initialWindowMetrics}>
          <Navigation />
        </SafeAreaProvider>
      </StoreContext.Provider>
    </ApolloProvider>
  )
}

export default withWalletConnect(App, {
  bridge: 'https://bridge.walletconnect.org',
  clientMeta: {
    description: 'Connect with SappChat',
    name: 'SappChat',
    url: 'https://app.sappchat.com',
    icons: ['https://drive.google.com/file/d/1irRNy_gHMkSllUWq71saY36POEx5CAhW/view?usp=sharing'],
  },
  redirectUrl: Config.linkingPrefixes[1], // TODO: temp
  storageOptions: {
    asyncStorage: AsyncStorage,
  },
  // renderQrcodeModal: ({ visible, walletServices }: RenderQrcodeModalProps) => {
  //   console.log('Modal', JSON.stringify(walletServices))
  //   return null
  // },
})
