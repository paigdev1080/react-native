import { ApolloCache, ApolloClient, useSubscription } from '@apollo/client'

import concat from 'lodash/concat'

import messageFragment from 'graphql/fragments/chat/message.graphql'
import channelsQuery from 'graphql/queries/chat/channels.graphql'
import requestQuery from 'graphql/queries/request.graphql'
import channelCreatedSubscription from 'graphql/subscriptions/chat/channelCreated.graphql'
import channelDeletedSubscription from 'graphql/subscriptions/chat/channelDeleted.graphql'
import channelUpdatedSubscription from 'graphql/subscriptions/chat/channelUpdated.graphql'
import channelUserExpelledSubscription from 'graphql/subscriptions/chat/channelUserExpelled.graphql'
import messageCreatedSubscription from 'graphql/subscriptions/chat/messageCreated.graphql'
import messageDeletedSubscription from 'graphql/subscriptions/chat/messageDeleted.graphql'
import messageUpdatedSubscription from 'graphql/subscriptions/chat/messageUpdated.graphql'
import unreadCounterUpdatedSubscription from 'graphql/subscriptions/chat/unreadCounterUpdated.graphql'

import { CHANNELS_QUERY_LIMIT, ChatMessageSystemKind } from 'constants/values'

const updateLastMessage = (cache: ApolloCache<any>, message: Api.ChatMessage, erase = false) => {
  const entity = { __typename: 'ChatChannel', channelId: message.channelId }
  const lastMessageRef = erase
    ? null
    : cache.writeFragment({
        data: message,
        fragment: messageFragment,
        fragmentName: 'ChatMessageFields',
      })

  cache.modify({
    id: cache.identify(entity),
    fields: {
      lastMessage: () => lastMessageRef,
    },
  })
}

function updateSystemMessageReferences(client: ApolloClient<any>, message: Api.ChatMessage) {
  if (message.systemKind === ChatMessageSystemKind.RequestCrypto && message.requestCryptoId) {
    client.query({
      query: requestQuery,
      variables: { id: message.requestCryptoId },
      fetchPolicy: 'network-only',
    })
  }
}

// TODO: don't really need it. test more
const updateUnreadCounter = (cache: ApolloCache<any>, unreadCounter?: Api.ChatUnreadCounter) => {
  if (!unreadCounter?.channelId) return

  const entity = {
    __typename: 'ChatChannel',
    id: unreadCounter.channelId,
  }

  cache.modify({
    id: cache.identify(entity),
    fields: {
      unreadCount: () => unreadCounter.unreadCount || 0,
      hasUnreadMessages: () => unreadCounter.hasUnreadMessages || false,
    },
  })
}

const addChannel = (cache: ApolloCache<any>, channel: Api.ChatChannel, query: any) => {
  const data: any = cache.readQuery(query)
  if (!data) return

  const channels = concat(channel, data.channels.channels)
  cache.writeQuery({ ...query, data: { channels: { ...data.channels, channels } } })
}

const cQuery = { query: channelsQuery, variables: { limit: CHANNELS_QUERY_LIMIT, cursor: null } }

function ChatManager() {
  useSubscription(messageCreatedSubscription, {
    onSubscriptionData: ({ client, subscriptionData }) => {
      updateLastMessage(client.cache, subscriptionData.data?.messageCreated)
    },
  })

  useSubscription(messageUpdatedSubscription, {
    onSubscriptionData: ({ client, subscriptionData }) => {
      updateLastMessage(client.cache, subscriptionData.data?.messageUpdated)
      updateSystemMessageReferences(client, subscriptionData.data?.messageUpdated)
    },
  })

  useSubscription(messageDeletedSubscription, {
    onSubscriptionData: ({ client, subscriptionData }) => {
      updateLastMessage(client.cache, subscriptionData.data?.messageDeleted, true)
    },
  })

  useSubscription(unreadCounterUpdatedSubscription, {
    onSubscriptionData: ({ client, subscriptionData }) => {
      updateUnreadCounter(client.cache, subscriptionData.data?.unreadCounterUpdated)
    },
  })

  useSubscription(channelCreatedSubscription, {
    onSubscriptionData: ({ client, subscriptionData }) => {
      addChannel(client.cache, subscriptionData.data?.channelCreated, cQuery)
    },
  })

  useSubscription(channelUpdatedSubscription, {
    onSubscriptionData: () => {
      // NOTE: nothing here at the moment
    },
  })

  useSubscription(channelDeletedSubscription, {
    onSubscriptionData: async ({ client, subscriptionData }) => {
      const channelId = subscriptionData.data?.channelDeleted?.id
      if (channelId) {
        client.cache.evict({
          id: `ChatChannel:${channelId}`,
        })
      }
    },
  })

  useSubscription(channelUserExpelledSubscription, {
    onSubscriptionData: async ({ client, subscriptionData }) => {
      const channelId = subscriptionData.data?.channelUserExpelled?.id
      if (channelId) {
        client.cache.evict({
          id: `ChatChannel:${channelId}`,
        })
      }
    },
  })

  return null
}

export default ChatManager
