import { ApolloLink, HttpLink, Operation } from '@apollo/client'
import { BatchHttpLink } from '@apollo/client/link/batch-http'

import ServicesConfig from 'config/services'

const uri = `${ServicesConfig.api.chatRequestUrl}/graphql`

const batchHttpLink = new BatchHttpLink({ uri, headers: { batch: 'true' } })
const httpLink = new HttpLink({ uri })

const hasBatchOperation = (operation: Operation) => operation.getContext().batch === true

export default ApolloLink.split(hasBatchOperation, batchHttpLink, httpLink)
