import { ApolloLink } from '@apollo/client'
import { getMainDefinition } from 'apollo-utilities'

import chatRequestLink from './chatRequest'
import ChatSubscriptionLink from './chatSubscription'
import mainRequestLink from './mainRequest'
import MainSubscriptionLink from './mainSubscription'

const isChatOperation = ({ getContext, operationName }) =>
  getContext().chat === true || (operationName && operationName.startsWith('Chat'))

const hasSubscriptionOperation = ({ query }) => {
  const definition = getMainDefinition(query)
  return definition.kind === 'OperationDefinition' && definition.operation === 'subscription'
}

export default function createRequestLink() {
  return ApolloLink.split(
    isChatOperation,
    ApolloLink.split(hasSubscriptionOperation, new ChatSubscriptionLink(), chatRequestLink),
    ApolloLink.split(hasSubscriptionOperation, new MainSubscriptionLink(), mainRequestLink),
  )
}
