import React, { forwardRef, useCallback, useImperativeHandle, useMemo, useRef } from 'react'

import map from 'lodash/map'

import { Column, FlatList } from 'components/ui'

import { Indicator } from './styles'
import UserMessageItem from './UserMessageItem'

type Props = {
  loadingMore: boolean
  messages: Api.ChatMessage[]
  onLoadMore: () => void
}

type Ref = {
  scrollTo: ({ offset, animated }: { offset: number; animated?: boolean }) => void
  scrollToBottom: (animated?: boolean) => void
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

type ListRef = {
  scrollToOffset: ({ offset, animated }: { offset: number; animated?: boolean }) => void
}

const MessageList = forwardRef<Ref, Props>(({ loadingMore, messages, onLoadMore }, ref) => {
  const listRef = useRef<ListRef>()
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

  const scrollTo = useCallback((options: { animated?: boolean; offset: number }) => {
    if (listRef.current && options) {
      listRef.current.scrollToOffset(options)
    }
  }, [])

  const scrollToBottom = useCallback(
    (animated = true) => {
      scrollTo({ offset: 0, animated })
    },
    [scrollTo],
  )

  useImperativeHandle(ref, () => ({ scrollTo, scrollToBottom }), [scrollTo, scrollToBottom])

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
      ref={listRef}
      renderItem={renderItem}
      inverted
      onEndReached={onLoadMore}
      onEndReachedThreshold={0.2}
    />
  )
})

export default MessageList
