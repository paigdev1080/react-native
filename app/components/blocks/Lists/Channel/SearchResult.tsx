import React, { ComponentProps, memo, useCallback, useMemo } from 'react'

import ChannelSearchResultItem from 'components/blocks/ListItems/Channel/SearchResult'
import { FlatList } from 'components/ui'

import { ItemSeparator } from './styles'

type Props = ComponentProps<typeof FlatList> & {
  channels?: Api.ChatChannel[]
  onChannelPress?: (channel: Api.ChatChannel) => void
}

function ChannelSearchResultList({ channels = [], onChannelPress, ...rest }: Props) {
  const renderChannel = useCallback(
    ({ item }) => (
      <ChannelSearchResultItem item={item} px={5} onPress={() => onChannelPress?.(item)} />
    ),
    [onChannelPress],
  )

  return (
    <FlatList
      {...rest}
      ItemSeparatorComponent={ItemSeparator}
      data={channels}
      renderItem={renderChannel}
    />
  )
}

export default ChannelSearchResultList
