import { ApolloLink, FetchResult, Observable } from '@apollo/client'
import { createClient } from 'graphql-ws'
import ms from 'ms'

import map from 'lodash/map'

import { print } from 'graphql'

import ServicesConfig from 'config/services'

import shared from 'services/shared'
import { selectAccessToken } from 'services/store/session'

class ChatSubscriptionLink extends ApolloLink {
  client

  token

  socket

  constructor() {
    super()

    this.token = selectAccessToken()

    this.client = createClient({
      url: `${ServicesConfig.api.chatSubscriptionUrl}/graphql`,
      keepAlive: ms('30s'),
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

    shared.setChatSubscriptionLink(this)
  }

  request(operation): Observable<FetchResult<{ [key: string]: any }, Record<string, any>>> {
    return new Observable((sink) =>
      this.client.subscribe(
        { ...operation, query: print(operation.query) },
        {
          next: sink.next.bind(sink),
          complete: sink.complete.bind(sink),
          error: (err) => {
            if (err instanceof Error) {
              sink.error(err)
            } else {
              sink.error(new Error(map(err, ({ message }) => message).join(', ')))
            }
          },
        },
      ),
    )
  }

  async onTokenChanged(token) {
    if (this.socket && this.token !== token) {
      this.token = token
      this.socket.close(4205, 'Client Restart')
    }
  }
}

export default ChatSubscriptionLink
