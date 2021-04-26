import { ApolloClient } from '@apollo/client'

import { Store as StoreType } from 'services/store'

enum ServiceEnum {
  Api,
  Client,
  Store,
}

type Service = keyof typeof ServiceEnum

class Shared {
  private services: { [key in Service]?: unknown } = {}

  static instance: null | Shared = null

  constructor() {
    if (!Shared.instance) {
      Shared.instance = this
    }

    return Shared.instance
  }

  setApi(api: unknown) {
    this.services[ServiceEnum.Api] = api
  }

  getApi() {
    return this.services[ServiceEnum.Api]
  }

  setStore(store: StoreType) {
    this.services[ServiceEnum.Store] = store
  }

  getStore(): StoreType {
    return this.services[ServiceEnum.Store]
  }

  setClient(client: ApolloClient<any>) {
    this.services[ServiceEnum.Client] = client
  }

  getClient(): ApolloClient<any> {
    return this.services[ServiceEnum.Client]
  }
}

const instance = new Shared()

Object.freeze(instance)

export default instance
