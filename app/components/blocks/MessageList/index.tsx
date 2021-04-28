import React, { useCallback, useMemo } from 'react'

import map from 'lodash/map'

import { FlatList } from 'components/ui'

import UserMessageItem from './UserMessageItem'

type Props = {
  messages: Api.ChatMessage[]
}

type Item = {
  id: string
  type: ItemType
  data: any
}

enum ItemType {
  DateSeparator = 'DateSeparator',
  UserMessage = 'UserMessage',
}

function MessageList({ messages }: Props) {
  const data = useMemo(
    () =>
      map(messages, (item) => ({
        id: `${ItemType.UserMessage}-${item.id}`,
        type: ItemType.UserMessage,
        data: item,
      })),
    [messages],
  )

  const keyExtractor = useCallback((item: Item) => item.id, [])

  const renderItem = useCallback(
    ({ item, index }) => {
      const nextItem = data[index - 1] || null

      switch (item.type) {
        case ItemType.UserMessage:
          return (
            <UserMessageItem
              message={item.data}
              nextMessage={nextItem?.type === ItemType.UserMessage ? nextItem.data : null}
            />
          )
        default:
          return null
      }
    },
    [data],
  )

  return (
    <FlatList
      data={data}
      initialNumToRender={20}
      keyExtractor={keyExtractor}
      py={5}
      renderItem={renderItem}
      inverted
    />
  )
}

export default MessageList
