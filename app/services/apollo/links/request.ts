import { ApolloLink } from '@apollo/client'
import { getMainDefinition } from 'apollo-utilities'

import mainRequestLink from './mainRequest'
import mainSubscriptionLink from './mainSubscription'

const hasSubscriptionOperation = ({ query }) => {
  const definition = getMainDefinition(query)
  return definition.kind === 'OperationDefinition' && definition.operation === 'subscription'
}

export default ApolloLink.split(hasSubscriptionOperation, mainSubscriptionLink, mainRequestLink)
