import { ApolloCache, NormalizedCacheObject } from '@apollo/client'

function evict(id: string) {
  return function update(store: ApolloCache<NormalizedCacheObject>) {
    store.evict({ id: `ChatChannel:${id}` })
  }
}

export default { evict }
