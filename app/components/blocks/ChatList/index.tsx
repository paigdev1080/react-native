import React, { useCallback, useMemo, useState } from 'react'
import { useQuery } from '@apollo/client'
import { pick } from '@styled-system/props'
import { SpaceProps } from 'styled-system'

import chatChannelsQuery from 'graphql/queries/chat/channels.graphql'

import Utils from 'utils'

import { RefreshControl } from 'components/ui'

import { channels } from './demoutils'
import Item from './Item'
import { ItemSeparator, List } from './styles'

type Props = SpaceProps & {
  onSelect?: (user) => void
}

function ChatList({ onSelect, ...rest }: Props) {
  const [refreshing, setRefreshing] = useState(false)

  const { data } = useQuery(chatChannelsQuery, { fetchPolicy: 'network-only' })

  const listData = useMemo(() => channels(data), [data])

  const handleItemPress = useCallback(
    (channel) => () => {
      onSelect?.(channel)
    },
    [onSelect],
  )

  const renderItem = useCallback(
    ({ item }) => <Item channel={item} onPress={handleItemPress(item)} />,
    [handleItemPress],
  )

  const handleRefresh = useCallback(async () => {
    setRefreshing(true)
    await Utils.Promise.sleep(1250)
    setRefreshing(false)
  }, [])

  return (
    <List
      {...pick(rest)}
      ItemSeparatorComponent={ItemSeparator}
      data={listData}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
      renderItem={renderItem}
    />
  )
}

ChatList.defaultProps = {
  onSelect: undefined,
}

export default ChatList
