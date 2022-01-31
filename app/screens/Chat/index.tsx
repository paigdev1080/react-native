import React, { useCallback } from 'react'
import { NetworkStatus, useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import concat from 'lodash/concat'
import merge from 'lodash/merge'

import { plusIcon } from 'assets/images'

import channelsQuery from 'graphql/queries/chat/channels.graphql'

import { CHANNELS_QUERY_LIMIT } from 'constants/values'

import { useAppBecomeActive } from 'hooks'

import { ConversationList } from 'components/blocks'
import { Column, GradientButton, Icon } from 'components/ui'

import { FABContainer } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onCreateConversation: () => void
  onOpenConversation: (channel: Api.ChatChannel) => void
  onOpenChannel: (channel: Api.ChatChannel) => void
}

function ChatScreen({ onCreateConversation, onOpenConversation, onOpenChannel }: Props) {
  const { data: dataChannels, networkStatus, fetchMore } = useQuery(channelsQuery, {
    variables: { limit: CHANNELS_QUERY_LIMIT, cursor: null },
    notifyOnNetworkStatusChange: true,
    fetchPolicy: 'network-only',
  })

  const cursor = dataChannels?.channels?.cursor?.next
  const loadingMore = networkStatus === NetworkStatus.fetchMore

  const handleLoadMore = useCallback(() => {
    const cursor = data?.channels?.cursor
    if (!cursor?.next || loadingMore) {
      return
    }

    fetchMore({
      variables: {
        cursor: cursor.next,
      },
      // TODO: replace with "typePolicies"
      updateQuery: (prev: any, { fetchMoreResult }: any) => {
        const { rows, cursor: nextCursor } = fetchMoreResult?.channels ?? {}
        return merge({}, prev, {
          channels: {
            cursor: nextCursor?.next,
            channels: concat(prev.channels.rows, channels || []),
          },
        })
      },
    })
  }, [data, loadingMore, fetchMore])

  useAppBecomeActive(() => {
    refetch({ limit: CHANNELS_QUERY_LIMIT, cursor: null }).then()
  })

  return (
    <Column stretch>
      <ConversationList
        channels={dataChannels?.channels?.rows || []}
        loadingMore={loadingMore}
        onLoadMore={handleLoadMore}
        onOpenChannel={onOpenChannel}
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
