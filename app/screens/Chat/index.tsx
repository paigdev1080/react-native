import React, { useCallback } from 'react'
import { ApolloCache, NetworkStatus, useQuery, useSubscription } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import concat from 'lodash/concat'
import map from 'lodash/map'
import merge from 'lodash/merge'
import reject from 'lodash/reject'

import { plusIcon } from 'assets/images'

import channelsQuery from 'graphql/queries/chat/channels.graphql'
import channelCreatedSubscription from 'graphql/subscriptions/chat/channelCreated.graphql'
import channelDeletedSubscription from 'graphql/subscriptions/chat/channelDeleted.graphql'
import messageCreatedSubscription from 'graphql/subscriptions/chat/messageCreated.graphql'
import messageDeletedSubscription from 'graphql/subscriptions/chat/messageDeleted.graphql'
import messageEditedSubscription from 'graphql/subscriptions/chat/messageEdited.graphql'
import unreadCountersUpdatedSubscription from 'graphql/subscriptions/chat/unreadCountersUpdated.graphql'

import { ConversationList } from 'components/blocks'
import { Column, GradientButton, Icon } from 'components/ui'

import { FABContainer } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onCreateConversation: () => void
  onOpenConversation: (channel: Api.ChatChannel) => void
}

const updateLastMessage = (cache: ApolloCache<any>, message: Api.ChatMessage, query: any) => {
  const data: any = cache.readQuery(query)

  if (!data) {
    return
  }

  const channels = map(data.channels.channels, (channel: Api.ChatChannel) =>
    channel.id === message.channelId ? { ...channel, lastMessage: null } : channel,
  )

  cache.writeQuery({
    ...query,
    data: { channels: { ...data.channels, channels } },
  })
}

const updateUnreadCounter = (
  cache: ApolloCache<any>,
  unreadCounter: Api.ChatUnreadCounter,
  query: any,
) => {
  const data: any = cache.readQuery(query)

  if (!data) {
    return
  }

  const channels = map(data.channels.channels, (channel: Api.ChatChannel) => {
    if (channel.id !== unreadCounter.channelId) {
      return channel
    }

    return {
      ...channel,
      unreadCount: unreadCounter.unreadCount || 0,
      hasUnreadMessages: unreadCounter.hasUnreadMessages || false,
    }
  })

  cache.writeQuery({
    ...query,
    data: { channels: { ...data.channels, channels } },
  })
}

const addChannel = (cache: ApolloCache<any>, channel: Api.ChatChannel, query: any) => {
  const data: any = cache.readQuery(query)

  if (!data) {
    return
  }

  const channels = concat(channel, data.channels.channels)
  cache.writeQuery({ ...query, data: { channels: { ...data.channels, channels } } })
}

const removeChannel = (cache: ApolloCache<any>, channel: Api.ChatChannel, query: any) => {
  const data: any = cache.readQuery(query)

  if (!data) {
    return
  }

  const channels = reject(data.channels.channels, { id: channel.id })
  cache.writeQuery({ ...query, data: { channels: { ...data.channels, channels } } })
}

const cQuery = { query: channelsQuery, variables: { first: 20 } }

function ChatScreen({ onCreateConversation, onOpenConversation }: Props) {
  const { data, networkStatus, fetchMore } = useQuery(cQuery.query, {
    variables: cQuery.variables,
    notifyOnNetworkStatusChange: true,
    fetchPolicy: 'cache-and-network',
  })

  const cursor = data?.channels?.lastCursor
  const loadingMore = networkStatus === NetworkStatus.fetchMore

  useSubscription(messageCreatedSubscription, {
    onSubscriptionData: ({ client, subscriptionData }) => {
      updateLastMessage(client.cache, subscriptionData.data?.messageCreated, cQuery)
    },
  })

  useSubscription(messageEditedSubscription, {
    onSubscriptionData: ({ client, subscriptionData }) => {
      updateLastMessage(client.cache, subscriptionData.data?.messageEdited, cQuery)
    },
  })

  useSubscription(messageDeletedSubscription, {
    onSubscriptionData: ({ client, subscriptionData }) => {
      updateLastMessage(client.cache, subscriptionData.data?.messageDeleted, cQuery)
    },
  })

  useSubscription(unreadCountersUpdatedSubscription, {
    onSubscriptionData: ({ client, subscriptionData }) => {
      updateUnreadCounter(client.cache, subscriptionData.data?.unreadCountersUpdated, cQuery)
    },
  })

  useSubscription(channelCreatedSubscription, {
    onSubscriptionData: ({ client, subscriptionData }) => {
      addChannel(client.cache, subscriptionData.data?.channelCreated, cQuery)
    },
  })

  useSubscription(channelDeletedSubscription, {
    onSubscriptionData: ({ client, subscriptionData }) => {
      removeChannel(client.cache, subscriptionData.data?.channelDeleted, cQuery)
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
        const { channels, lastCursor: nextCursor } = fetchMoreResult.channels

        return merge({}, prev, {
          channels: {
            lastCursor: nextCursor,
            channels: concat(prev.channels.channels, channels),
          },
        })
      },
    })
  }, [cursor, loadingMore, fetchMore])

  return (
    <Column stretch>
      <ConversationList
        channels={data?.channels.channels || []}
        loadingMore={loadingMore}
        onLoadMore={handleLoadMore}
        onOpenConversation={onOpenConversation}
      />

      <FABContainer bottom={6} right={5}>
        <GradientButton
          icon={({ tintColor }) => <Icon glyph={plusIcon} size={17} tintColor={tintColor} />}
          onPress={onCreateConversation}
        />
      </FABContainer>
    </Column>
  )
}

export default ChatScreen
