import { ApolloProvider } from '@apollo/client'
import React, { useEffect, useState } from 'react'
import { initialWindowMetrics, SafeAreaProvider } from 'react-native-safe-area-context'
import SplashScreen from 'react-native-splash-screen'
import { StoreContext } from 'storeon/react'

import createApi from 'services/api'
import createClient from 'services/apollo'
import { getLocale, isLocaleSupported, setup } from 'services/i18n'
import Shared from 'services/shared'
import createStore from 'services/store'
import { selectLocale } from 'services/store/i18n'
import Wallet from 'services/wallet'

import Navigation from 'navigation'

const store = createStore()
const { client, persistor } = createClient()
Shared.setApi(createApi())

function App() {
  const [rehydrated, setRehydrated] = useState(false)

  useEffect(() => {
    ;(async () => {
      const response = await Wallet.signTransaction(
        {
          toAddress: 'TADTWjAZoW7jPgjPnpUHe9Mhcm7EYgeajv',
          amount: 1,
          feeLimit: 1,
        },
        Wallet.CoinType.bitcoin,
        true,
      )

      console.log({ response })
    })()
  })

  useEffect(() => {
    ;(async () => {
      await persistor()

      // NOTE: Stored locale may not be supported anymore. Reset it to default one
      const locale = selectLocale()
      const supportedLocale = getLocale()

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

export default App
