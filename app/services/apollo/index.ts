import { ApolloClient, ApolloLink, InMemoryCache, NormalizedCacheObject } from '@apollo/client'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { AsyncStorageWrapper, CachePersistor } from 'apollo3-cache-persist'

import { createAuthLink, createErrorLink, createRequestLink, tokenRefreshLink } from './links'

export type Client = ApolloClient<NormalizedCacheObject>

type ClientPayload = {
  client: Client
  persistor: () => Promise<void>
}

export default function createClient(): ClientPayload {
  const cache = new InMemoryCache({
    typePolicies: {
      UserProfile: {
        keyFields: ['userId'],
      },
    },
  })

  const client = new ApolloClient({
    cache,
    link: ApolloLink.from([
      tokenRefreshLink,
      createAuthLink(),
      createErrorLink(),
      createRequestLink(),
    ]),
  })

  return {
    client,

    persistor: async () => {
      const persistor = new CachePersistor({
        cache,
        storage: new AsyncStorageWrapper(AsyncStorage),
        // trigger: __DEV__ ? 'write' : 'background',
        trigger: 'background',
      })

      await persistor.restore()

      client.onClearStore(async () => {
        persistor.purge()
      })
    },
  }
}
