/* eslint no-param-reassign: 0 */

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
  DaySeparator = 'DaySeparator',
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
      const prevItem = data[index - 1] || {}
      const nextItem = data[index + 1] || {}

      switch (item.type) {
        case ItemType.UserMessage:
          return (
            <UserMessageItem
              message={item.data}
              nextMessage={nextItem.type === ItemType.UserMessage ? nextItem.data : null}
              prevMessage={prevItem.type === ItemType.UserMessage ? prevItem.data : null}
            />
          )
        default:
          return null
      }
    },
    [data],
  )

  return (
    <FlatList data={data} keyExtractor={keyExtractor} py={5} renderItem={renderItem} inverted />
  )
}

export default MessageList
