import { ApolloLink, Observable } from '@apollo/client'
import { createClient } from 'graphql-ws'

import { print } from 'graphql'

import ServicesConfig from 'config/services'

import Shared from 'services/shared'
import { selectAccessToken } from 'services/store/session'

class WebSocketLink extends ApolloLink {
  client

  token

  socket

  constructor() {
    super()

    this.token = selectAccessToken()

    this.client = createClient({
      url: `${ServicesConfig.api.mainSubscriptionUrl}/subscriptions`,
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

  request(operation) {
    return new Observable<any>((sink) =>
      this.client.subscribe(
        { ...operation, query: print(operation.query) },
        {
          next: sink.next.bind(sink),
          complete: sink.complete.bind(sink),
          error: (err) => {
            if (err instanceof Error) {
              sink.error(err)
            } else {
              sink.error(new Error(err.map(({ message }) => message).join(', ')))
            }
          },
        },
      ),
    )
  }

  onTokenChanged(token) {
    if (this.socket && this.token !== token) {
      this.token = token
      this.socket.close(4205, 'Client Restart')
    }
  }
}

export default WebSocketLink
