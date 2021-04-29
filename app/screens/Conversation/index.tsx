import React, { ElementRef, useCallback, useEffect, useMemo, useRef } from 'react'
import { ApolloCache, NetworkStatus, useMutation, useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'
import KeyboardSpacer from 'react-native-keyboard-spacer'

import concat from 'lodash/concat'
import merge from 'lodash/merge'

import createMessageMutation from 'graphql/mutations/chat/createMessage.graphql'
import readMessagesMutation from 'graphql/mutations/chat/readMessages.graphql'
import messagesQuery from 'graphql/queries/chat/messages.graphql'

import t from 'services/i18n'
import { invokeForPlatform } from 'services/picking'
import { SafeAreaView, useSafeAreaInsets } from 'services/safeArea'
import { showError } from 'services/toast'

import Utils from 'utils'

import { MessageInput, MessageList } from 'components/blocks'
import { Column } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string>

const getMessagesQuery = (channelId: string) => ({
  query: messagesQuery,
  variables: { channelId, first: 20 },
})

const addMessage = (cache: ApolloCache<any>, message: Api.ChatMessage, query: any) => {
  const data: any = cache.readQuery(query)

  if (!data) {
    return
  }

  const messages = concat(message, data.messages.messages)
  cache.writeQuery({ ...query, data: { messages: { ...data.messages, messages } } })
}

function ConversationScreen({ route }: Props) {
  const { bottom } = useSafeAreaInsets()
  const listRef = useRef<ElementRef<typeof MessageList>>(null)

  const channelId = route.params?.channelId
  const mQuery = useMemo(() => getMessagesQuery(channelId), [channelId])

  const { data, networkStatus, fetchMore } = useQuery(mQuery.query, {
    variables: mQuery.variables,
    notifyOnNetworkStatusChange: true,
    fetchPolicy: 'cache-and-network',
  })

  const cursor = data?.messages?.lastCursor
  const loadingMore = networkStatus === NetworkStatus.fetchMore

  const [createMessage] = useMutation(createMessageMutation, {
    update: (cache, response: any) => {
      addMessage(cache, response.data.createMessage, mQuery)
    },
  })

  const [readMessages] = useMutation(readMessagesMutation, {
    variables: { channelId },
  })

  useEffect(() => {
    readMessages()
  }, [readMessages])

  const handleLoadMore = useCallback(() => {
    if (!cursor || loadingMore) {
      return
    }

    fetchMore({
      variables: {
        after: cursor,
      },
      // TODO: replace with "typePolicies"
      updateQuery: (prev: any, { fetchMoreResult }: any) => {
        const { messages, lastCursor: nextCursor } = fetchMoreResult.messages

        return merge({}, prev, {
          messages: {
            lastCursor: nextCursor,
            messages: concat(prev.messages.messages, messages),
          },
        })
      },
    })
  }, [cursor, loadingMore, fetchMore])

  const renderSpacer = () =>
    invokeForPlatform({
      ios: () => <KeyboardSpacer topSpacing={-bottom} />,
    })

  const handleSendMessage = useCallback(
    async (content) => {
      try {
        await createMessage({ variables: { channelId, content } })
        listRef.current?.scrollToBottom()
      } catch (error) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [channelId, createMessage],
  )

  return (
    <Column stretch>
      <MessageList
        loadingMore={loadingMore}
        messages={data?.messages?.messages || []}
        ref={listRef}
        onLoadMore={handleLoadMore}
      />

      <Column backgroundColor="backgroundAccent">
        <SafeAreaView style={{ width: '100%' }} bottom>
          <Column pb={5} pt={4} px={6}>
            <MessageInput onSendMessage={handleSendMessage} />
          </Column>
        </SafeAreaView>

        {renderSpacer()}
      </Column>
    </Column>
  )
}

export default ConversationScreen
