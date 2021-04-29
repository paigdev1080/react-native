import React, { ElementRef, useCallback, useMemo, useRef } from 'react'
import { ApolloCache, NetworkStatus, useMutation, useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'
import KeyboardSpacer from 'react-native-keyboard-spacer'

import concat from 'lodash/concat'
import merge from 'lodash/merge'

import createMessageMutation from 'graphql/mutations/chat/createMessage.graphql'
import moreMessagesQuery from 'graphql/queries/chat/moreMessages.graphql'

import t from 'services/i18n'
import { invokeForPlatform } from 'services/picking'
import { SafeAreaView, useSafeAreaInsets } from 'services/safeArea'
import { showError } from 'services/toast'

import Utils from 'utils'

import { MessageInput, MessageList } from 'components/blocks'
import { Column } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string>

const getMessagesQuery = (channelId: string) => ({
  query: moreMessagesQuery,
  variables: { channelId, first: 20 },
})

const addMessage = (cache: ApolloCache<any>, message: Api.ChatMessage, query: any) => {
  const data: any = cache.readQuery(query)

  if (!data) {
    return
  }

  const messages = concat(message, data.moreMessages.messages)
  cache.writeQuery({ ...query, data: { moreMessages: { ...data.moreMessages, messages } } })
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

  const cursor = data?.moreMessages?.lastCursor
  const loadingMore = networkStatus === NetworkStatus.fetchMore

  const [createMessage] = useMutation(createMessageMutation, {
    update: (cache, response: any) => {
      addMessage(cache, response.data.createMessage, mQuery)
    },
  })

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
        const { messages, lastCursor: nextCursor } = fetchMoreResult.moreMessages

        return merge({}, prev, {
          moreMessages: {
            messages: concat(prev.moreMessages.messages, messages),
            lastCursor: nextCursor,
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
    <Column justifyEnd stretch>
      <MessageList
        loadingMore={loadingMore}
        messages={data?.moreMessages?.messages || []}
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
