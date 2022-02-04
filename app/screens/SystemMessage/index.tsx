import React, { useCallback, useEffect } from 'react'
import { useApolloClient } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import requestQuery from 'graphql/queries/request.graphql'

import { ChatMessageSystemKind } from 'constants/values'

import { useApp } from 'services/app'

import { Column } from 'components/ui'

import { ActivityIndicator } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onRequestAccept?: (id: string) => void
  onRequestDetail?: (id: string) => void
  onTransactionDetail?: (id: string) => void
}

function SystemMessageScreen({
  route,
  onRequestAccept,
  onRequestDetail,
  onTransactionDetail,
}: Props) {
  const client = useApolloClient()
  const { viewer } = useApp()

  const process = useCallback(async () => {
    const message = route?.params?.message as Api.ChatMessage
    if (!message) return

    if (message.systemKind === ChatMessageSystemKind.SendCrypto && message.transactionId) {
      onTransactionDetail?.(message.transactionId)
    }

    if (message.systemKind === ChatMessageSystemKind.RequestCrypto && message.requestCryptoId) {
      const result = await client.query({
        query: requestQuery,
        variables: { id: message.requestCryptoId },
      })
      const request = result?.data?.request as Api.Request

      if (request.state === 'pending' && request.fromUserId !== viewer?.id) {
        onRequestAccept?.(message.requestCryptoId)
      } else {
        onRequestDetail?.(message.requestCryptoId)
      }
    }
  }, [client, route, viewer, onRequestAccept, onRequestDetail, onTransactionDetail])

  useEffect(() => {
    process()
  }, [process])

  return (
    <Column alignCenter justifyCenter stretch>
      <ActivityIndicator />
    </Column>
  )
}

SystemMessageScreen.defaultProps = {
  onRequestAccept: undefined,
  onRequestDetail: undefined,
  onTransactionDetail: undefined,
}

export default SystemMessageScreen
