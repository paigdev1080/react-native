import React, { useCallback } from 'react'
import { pick } from '@styled-system/props'

import ChannelItem from 'components/blocks/ListItems/Channel'
import { Column, FlatList } from 'components/ui'

import { Indicator, ItemSeparator } from './styles'

type Props = {
  channels: Api.ChatChannel[]
  hasMore?: boolean
  loadingMore?: boolean
  onChannelPress?: (channel: Api.ChatChannel) => void
  onLoadMore?: () => void
}

function ChannelList({
  channels,
  hasMore = false,
  loadingMore = false,
  onChannelPress,
  onLoadMore,
  ...rest
}: Props) {
  const renderContact = useCallback(
    ({ item }) => <ChannelItem item={item} px={5} onPress={() => onChannelPress?.(item)} />,
    [onChannelPress],
  )

  const renderFooter = useCallback(() => {
    if (loadingMore) {
      return (
        <Column my={4} alignCenter>
          <Indicator />
        </Column>
      )
    }

    return null
  }, [loadingMore])

  return (
    <FlatList
      {...pick(rest)}
      ItemSeparatorComponent={ItemSeparator}
      ListFooterComponent={renderFooter}
      data={channels}
      renderItem={renderContact}
      onEndReached={loadingMore || !hasMore ? undefined : onLoadMore}
      onEndReachedThreshold={loadingMore || !hasMore ? undefined : 0.4}
    />
  )
}

export default ChannelList
