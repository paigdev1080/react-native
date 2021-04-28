import React, { useCallback, useMemo } from 'react'

import map from 'lodash/map'

import { Column, FlatList } from 'components/ui'

import { Indicator } from './styles'
import UserMessageItem from './UserMessageItem'

type Props = {
  loadingMore: boolean
  messages: Api.ChatMessage[]
  onLoadMore: () => void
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

function MessageList({ loadingMore, messages, onLoadMore }: Props) {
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

  const renderFooter = useCallback(() => {
    if (loadingMore) {
      return (
        <Column mb={4} alignCenter>
          <Indicator />
        </Column>
      )
    }

    return null
  }, [loadingMore])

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
      ListFooterComponent={renderFooter}
      data={data}
      initialNumToRender={20}
      keyExtractor={keyExtractor}
      py={5}
      renderItem={renderItem}
      inverted
      onEndReached={onLoadMore}
      onEndReachedThreshold={0.2}
    />
  )
}

export default MessageList
