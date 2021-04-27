import * as AbsintheSocket from '@absinthe/socket'
import { ApolloLink } from '@apollo/client'
import { Socket as PhoenixSocket } from 'phoenix'

import first from 'lodash/first'

import ServicesConfig from 'config/services'

import Shared from 'services/shared'
import { selectAccessToken } from 'services/store/session'

import createAbsintheSocketLink from './absintheSocketLink'

class ChatSubscriptionLink extends ApolloLink {
  socket

  token

  link

  constructor() {
    super()

    this.token = selectAccessToken()
    // this.token = TEMP_TOKEN

    if (this.token) {
      this.createSubscriptionClient()
    }

    Shared.setChatSubscriptionLink(this)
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

  onTokenChanged(token) {
    console.log('token changed', token)

    if (token !== this.token) {
      this.token = token

      if (this.socket) {
        this.socket.phoenixSocket.disconnect()

        const firstChannel: any = first(this.socket.phoenixSocket.channels)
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
