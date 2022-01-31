import { ApolloLink, Observable } from '@apollo/client'
import { createClient } from 'graphql-ws'

import { print } from 'graphql'

import ServicesConfig from 'config/services'

import Shared from 'services/shared'
import { selectAccessToken } from 'services/store/session'

export default class MainSubscriptionLink extends ApolloLink {
  client

  token

  socket: any

  constructor() {
    super()

    this.token = selectAccessToken()
    this.client = createClient({
      url: `${ServicesConfig.api.mainSubscriptionUrl}/graphql`,
      on: {
        connected: (socket) => {
          this.socket = socket
        },
        closed: () => {
          this.socket = null
        },
      },
      connectionParams: () => {
        const token = selectAccessToken()
        return token ? { Authorization: `Bearer ${token}` } : {}
      },
    })

    Shared.setWebSocketLink(this)
  }

  request(operation: any) {
    return new Observable<any>((sink) =>
      this.client.subscribe(
        { ...operation, query: print(operation.query) },
        {
          next: sink.next.bind(sink),
          complete: sink.complete.bind(sink),
          error: (error: any) => {
            if (error instanceof Error) {
              sink.error(error)
            } else {
              sink.error(new Error(error.map(({ message }) => message).join(', ')))
            }
          },
        },
      ),
    )
  }

  onTokenChanged(token?: string) {
    if (this.socket && this.token !== token) {
      this.token = token
      this.socket.close(4205, 'Client Restart')
    }
  }
}
