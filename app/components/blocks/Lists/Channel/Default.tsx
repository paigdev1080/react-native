import React, { ComponentProps, useCallback } from 'react'

import ChannelDefaultItem from 'components/blocks/ListItems/Channel/Default'
import { Column, FlatList } from 'components/ui'

import { Indicator, ItemSeparator } from './styles'

type Props = ComponentProps<typeof FlatList> & {
  channels?: Api.ChatChannel[]
  hasMore?: boolean
  loadingMore?: boolean
  onChannelPress?: (channel: Api.ChatChannel) => void
  onLoadMore?: () => void
}

function ChannelDefaultList({
  channels = [],
  hasMore = false,
  loadingMore = false,
  onChannelPress,
  onLoadMore,
  ...rest
}: Props) {
  const renderChannel = useCallback(
    ({ item }) => <ChannelDefaultItem item={item} px={5} onPress={() => onChannelPress?.(item)} />,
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
      {...rest}
      ItemSeparatorComponent={ItemSeparator}
      ListFooterComponent={renderFooter}
      data={channels}
      renderItem={renderChannel}
      onEndReached={loadingMore || !hasMore ? undefined : onLoadMore}
      onEndReachedThreshold={loadingMore || !hasMore ? undefined : 0.4}
    />
  )
}

export default ChannelDefaultList
