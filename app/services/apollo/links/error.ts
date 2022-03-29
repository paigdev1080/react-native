/* eslint no-console: 0 */

import { onError } from '@apollo/client/link/error'

import forEach from 'lodash/forEach'

export default function createErrorLink() {
  return onError(({ response, graphQLErrors, networkError, operation }) => {
    if (networkError)
      console.error(`[Network error]: Operation: ${operation?.operationName}`, {
        networkError: JSON.stringify(networkError),
        graphQLErrors,
      })

    if (graphQLErrors) {
      forEach(graphQLErrors, ({ message, path, ...rest }) => {
        if (message === 'PersistedQueryNotFound') return

        console.log(
          `[GraphQL error]: Operation: ${
            operation?.operationName
          }, Message: ${message}, Path: ${path} Rest: ${JSON.stringify(rest)}`,
        )
      })
    }

    if (operation.operationName === 'Me' && response) {
      response.errors = undefined
    }
  })
}
