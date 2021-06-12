import React, { useCallback } from 'react'
import { NetworkStatus, useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import concat from 'lodash/concat'
import merge from 'lodash/merge'

import { plusIcon } from 'assets/images'

import channelsQuery from 'graphql/queries/chat/channels.graphql'

import { ImagePickerCoordinator } from 'coordinators'

import { ConversationList } from 'components/blocks'
import { Column, GradientButton, Icon } from 'components/ui'

import { FABContainer } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onCreateConversation: () => void
  onOpenConversation: (channel: Api.ChatChannel) => void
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
          onPress={() => {
            ImagePickerCoordinator.start({ source: ImagePickerCoordinator.SOURCE.IMAGE_LIBRARY })
          }}
        />
      </FABContainer>
    </Column>
  )
}

export default ChatScreen
