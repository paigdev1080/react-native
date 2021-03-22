import { Store as StoreType } from 'services/store'

enum ServiceKeyEnum {
  Api,
  Store,
}

type ServiceKey = keyof typeof ServiceKeyEnum

class Shared {
  private services: { [key in ServiceKey]?: unknown } = {}

  static instance: null | Shared = null

  constructor() {
    if (!Shared.instance) {
      Shared.instance = this
    }

    return Shared.instance
  }

  setApi(api: unknown) {
    this.services[ServiceKeyEnum.Api] = api
  }

  getApi() {
    return this.services[ServiceKeyEnum.Api]
  }

  setStore(store: StoreType) {
    this.services[ServiceKeyEnum.Store] = store
  }

  getStore() {
    return this.services[ServiceKeyEnum.Store]
  }
}

const instance = new Shared()

Object.freeze(instance)

export default instance
