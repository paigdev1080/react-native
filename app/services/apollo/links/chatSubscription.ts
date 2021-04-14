import { Platform } from 'react-native'
import * as AbsintheSocket from '@absinthe/socket'
import { ApolloLink } from '@apollo/client'
import { Socket as PhoenixSocket } from 'phoenix'

import first from 'lodash/first'

import ServicesConfig from 'config/services'

import { selectAccessToken } from 'services/store/session'

import createAbsintheSocketLink from './absintheSocketLink'

const TEMP_TOKEN = Platform.select({
  ios:
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJkY2FlOWFkNC0zZjhlLTQwZTYtOWIwOC1hMGRiOTBmODhjNjkiLCJrZXkiOiJPeHNyeFE2MnV0ZTUiLCJpYXQiOjE2MTc2ODkwMjUsImV4cCI6MTYxODI5MzgyNX0.Piimo4vdJdo_wzt6KzXd4CpWfC89kKmcsmprvdkiEks',
  android:
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI3YmQyNTAzNi0xNjYyLTQ2ZGUtYjYzYi03Mjc3ZDZjMjdlZjMiLCJrZXkiOiJlY3JPX2dYQVYwdGgiLCJpYXQiOjE2MTc2ODk2NTgsImV4cCI6MTYxODI5NDQ1OH0.MTs3VjHNsPTgkc2HPeZv9JW3IJyrxyYbJE5eIkKsl0g',
})

class ChatSubscriptionLink extends ApolloLink {
  socket

  token

  link

  constructor() {
    super()

    // this.token = selectAccessToken()
    this.token = TEMP_TOKEN

    if (this.token) {
      this.createSubscriptionClient()
    }
  }

  request(operation, forward) {
    return this.link.request(operation, forward)
  }

  createSubscriptionClient() {
    const phoenixSocket = new PhoenixSocket(`${ServicesConfig.api.chatSubscriptionUrl}/socket`, {
      params: () => ({ token: this.token }),
      reconnectAfterMs: () => 5000,
    })

    this.socket = AbsintheSocket.create(phoenixSocket)

    this.link = createAbsintheSocketLink(this.socket)
  }

  onTokenChanged() {
    const newToken = selectAccessToken()
    console.log('token changed', newToken)

    if (newToken !== this.token) {
      this.token = newToken

      if (this.socket) {
        this.socket.phoenixSocket.disconnect()

        const firstChannel = first(this.socket.phoenixSocket.channels)
        if (firstChannel) firstChannel.leave()

        if (this.token) {
          this.socket.channel = this.socket.phoenixSocket.channel('__absinthe__:control')
          this.socket.channelJoinCreated = false
          this.socket.phoenixSocket.connect()
        }
      } else if (this.token) {
        this.createSubscriptionClient()
      }
    }
  }
}

export default ChatSubscriptionLink
