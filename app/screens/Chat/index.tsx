import React, { useCallback, useEffect } from 'react'
import { NetworkStatus, useQuery } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'

import concat from 'lodash/concat'
import merge from 'lodash/merge'

import { plusIcon } from 'assets/images'
import MagnifierIcon from 'assets/images/magnifier.svg'

import channelsQuery from 'graphql/queries/chat/channels.graphql'

import { CHANNELS_QUERY_LIMIT } from 'constants/values'

import { useAppBecomeActive } from 'hooks'

import { ChannelDefaultList } from 'components/blocks'
import { HeaderButton } from 'components/new/ui'
import { Column, GradientButton, Icon } from 'components/ui'

import { FABContainer } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onCreateConversation?: () => void
  onOpenConversation?: (channel: Api.ChatChannel) => void
  onSearchChannel?: () => void
}

function ChatScreen({ onCreateConversation, onOpenConversation, onSearchChannel }: Props) {
  const navigation = useNavigation()

  const { data, networkStatus, fetchMore, refetch } = useQuery(channelsQuery, {
    variables: { limit: CHANNELS_QUERY_LIMIT, cursor: null },
    notifyOnNetworkStatusChange: true,
    fetchPolicy: 'network-only',
  })

  const loadingMore = networkStatus === NetworkStatus.fetchMore
  const hasMore = !!data?.channels?.cursor?.next

  useEffect(() => {
    navigation.setOptions({
      renderAccessory: ({ tintColor }) => (
        <HeaderButton onPress={onSearchChannel}>
          <MagnifierIcon fill={tintColor} />
        </HeaderButton>
      ),
    })
  }, [navigation, onSearchChannel])

  const handleLoadMore = useCallback(() => {
    const cursor = data?.channels?.cursor

    if (!hasMore || loadingMore) {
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
            cursor: nextCursor,
            rows: concat(prev.channels.rows, rows ?? []),
          },
        })
      },
    })
  }, [data, loadingMore, hasMore, fetchMore])

  useAppBecomeActive(() => {
    refetch({ limit: CHANNELS_QUERY_LIMIT, cursor: null }).then()
  })

  return (
    <Column stretch>
      <ChannelDefaultList
        channels={data?.channels?.rows}
        hasMore={hasMore}
        loadingMore={loadingMore}
        onChannelPress={onOpenConversation}
        onLoadMore={handleLoadMore}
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
