import React, { useCallback, useState } from 'react'
import { pick } from '@styled-system/props'
import { SpaceProps } from 'styled-system'

import Utils from 'utils'

import { RefreshControl } from 'components/ui'

import Item from './Item'
import { ItemSeparator, List } from './styles'

type Props = SpaceProps & {
  onSelect?: (user) => void
}

const TEST_DATA = [
  {
    id: '72dc32c1-5670-43d9-bbcc-1e45d1bc75e0',
    online: true,
    profile: {
      firstName: 'First',
      lastName: 'Last',
      avatar: { medium: 'https://placekitten.com/120/120' },
    },
  },
  {
    id: '81c68ee4-9c87-452f-92da-c1c310d9f632',
    profile: {
      firstName: 'Second',
      lastName: 'User',
    },
  },
  {
    id: '81c68ee4-9c87-452f-92da-c1c310d9f63',
    profile: {
      firstName: 'Second',
      lastName: 'User',
    },
  },
  {
    id: '81c68ee4-9c87-452f-92da-c1c310d9f6',
    profile: {
      firstName: 'Second',
      lastName: 'User',
    },
  },
  {
    id: '81c68ee4-9c87-452f-92da-c1c310d9f',
    profile: {
      firstName: 'Second',
      lastName: 'User',
    },
  },
  {
    id: '81c68ee4-9c87-452f-92da-c1c310d9',
    profile: {
      firstName: 'Second',
      lastName: 'User',
    },
  },
  {
    id: '81c68ee4-9c87-452f-92da-c1c310d',
    profile: {
      firstName: 'Second',
      lastName: 'User',
    },
  },
  {
    id: '81c68ee4-9c87-452f-92da-c1c310',
    profile: {
      firstName: 'Second',
      lastName: 'User',
    },
  },
  {
    id: '81c68ee4-9c87-452f-92da-c1c31',
    profile: {
      firstName: 'Second',
      lastName: 'User',
    },
  },
  {
    id: '81c68ee4-9c87-452f-92da-c1c3',
    profile: {
      firstName: 'Second',
      lastName: 'User',
    },
  },
  {
    id: '81c68ee4-9c87-452f-92da-c1c',
    profile: {
      firstName: 'Second',
      lastName: 'User',
    },
  },
  {
    id: '81c68ee4-9c87-452f-92da-c1',
    profile: {
      firstName: 'Second',
      lastName: 'User',
    },
  },
  {
    id: '81c68ee4-9c87-452f-92da-c',
    profile: {
      firstName: 'Second',
      lastName: 'User',
    },
  },
]

function ChatList({ onSelect, ...rest }: Props) {
  const [refreshing, setRefreshing] = useState(false)

  const handleItemPress = useCallback(
    (user) => () => {
      onSelect?.(user)
    },
    [onSelect],
  )

  const renderItem = useCallback(
    ({ item }) => <Item user={item} onPress={handleItemPress(item)} />,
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
      data={TEST_DATA}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
      renderItem={renderItem}
    />
  )
}

ChatList.defaultProps = {
  onSelect: undefined,
}

export default ChatList
