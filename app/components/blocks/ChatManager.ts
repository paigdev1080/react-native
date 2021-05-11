import { ApolloCache, useSubscription } from '@apollo/client'

import concat from 'lodash/concat'
import map from 'lodash/map'
import reject from 'lodash/reject'

import channelsQuery from 'graphql/queries/chat/channels.graphql'
import channelCreatedSubscription from 'graphql/subscriptions/chat/channelCreated.graphql'
import channelDeletedSubscription from 'graphql/subscriptions/chat/channelDeleted.graphql'
import messageCreatedSubscription from 'graphql/subscriptions/chat/messageCreated.graphql'
import messageDeletedSubscription from 'graphql/subscriptions/chat/messageDeleted.graphql'
import messageEditedSubscription from 'graphql/subscriptions/chat/messageEdited.graphql'
import unreadCountersUpdatedSubscription from 'graphql/subscriptions/chat/unreadCountersUpdated.graphql'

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

function ChatManager() {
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

  return null
}

export default ChatManager
