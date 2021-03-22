import { WebSocketLink } from '@apollo/client/link/ws'

import ServicesConfig from 'config/services'

export default new WebSocketLink({
  uri: `${ServicesConfig.api.mainSubscriptionUrl}/subscriptions`,
  options: { reconnect: true },
  credentials: 'include',
})
