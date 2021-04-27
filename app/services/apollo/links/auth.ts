import { ApolloLink } from '@apollo/client'

import { selectAccessToken } from 'services/store/session'

export default function createAuthLink() {
  return new ApolloLink((operation, forward) => {
    operation.setContext((prevContext: Record<string, Record<string, unknown>>) => {
      const accessToken = selectAccessToken()

      return {
        headers: {
          ...prevContext.headers,
          Authorization: accessToken ? `Bearer ${accessToken}` : null,
        },
      }
    })

    return forward(operation)
  })
}
