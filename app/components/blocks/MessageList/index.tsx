import React, { forwardRef, useCallback, useImperativeHandle, useMemo, useRef } from 'react'
import { DateTime } from 'luxon'

import transform from 'lodash/transform'

import Utils from 'utils'

import { Column, FlatList } from 'components/ui'

import DateSeparatorItem from './DateSeparatorItem'
import { Indicator } from './styles'
import TransactionItem from './TransactionItem'
import UserMessageItem from './UserMessageItem'

type Props = {
  loadingMore: boolean
  messages: Api.ChatMessage[]
  showAvatar: boolean
  onDeleteMessage: (message: Api.ChatMessage) => void
  onEditMessage: (message: Api.ChatMessage) => void
  onLoadMore: () => void
  onRequestAccept?: (id: string) => void
  onTransactionDetail?: (id: string) => void
}

type Ref = {
  scrollTo: ({ offset, animated }: { offset: number; animated?: boolean }) => void
  scrollToBottom: (animated?: boolean) => void
}

type Item = {
  id: string
  type: ItemType
  data: any
  showAvatar?: boolean
}

enum ItemType {
  DateSeparator = 'DateSeparator',
  Transaction = 'Transaction',
  UserMessage = 'UserMessage',
}

const MessageList = forwardRef<Ref, Props>(
  (
    {
      loadingMore,
      showAvatar,
      messages,
      onLoadMore,
      onRequestAccept,
      onTransactionDetail,
      onDeleteMessage,
      onEditMessage,
    },
    ref,
  ) => {
    const listRef = useRef<any>()

    const data = useMemo(
      () =>
        transform(
          messages,
          (acc: Item[], message, index) => {
            const nextMessage = messages[index + 1] || null
            const sameDate = Utils.Chat.isSameDate(message, nextMessage)

            if (message.systemKind === 'SEND_CRYPTO' || message.systemKind === 'REQUEST_CRYPTO') {
              acc.push({
                showAvatar,
                id: `${ItemType.Transaction}-${message.transactionId || message.requestCryptoId}`,
                type: ItemType.Transaction,
                data: message,
              })
            } else {
              acc.push({
                showAvatar,
                id: `${ItemType.UserMessage}-${message.id}`,
                type: ItemType.UserMessage,
                data: message,
              })
            }

            if (!sameDate) {
              acc.push({
                id: `${ItemType.DateSeparator}-${index}`,
                type: ItemType.DateSeparator,
                data: DateTime.fromISO(message.insertedAt).toISODate(),
              })
            }
          },
          [],
        ),
      [showAvatar, messages],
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

    const handleTransactionItemAction = useCallback(
      (item) => {
        if (item.systemKind === 'REQUEST_CRYPTO' && item.requestCryptoId) {
          onRequestAccept?.(item.requestCryptoId)
        }
        if (item.systemKind === 'SEND_CRYPTO' && item.transactionId) {
          onTransactionDetail?.(item.transactionId)
        }
      },
      [onRequestAccept, onTransactionDetail],
    )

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
                showAvatar={item.showAvatar}
                onDeleteMessage={onDeleteMessage}
                onEditMessage={onEditMessage}
              />
            )
          case ItemType.Transaction:
            return (
              <TransactionItem
                message={item.data}
                nextMessage={
                  nextItem?.type === ItemType.UserMessage || nextItem?.type === ItemType.Transaction
                    ? nextItem.data
                    : null
                }
                showAvatar={item.showAvatar}
                onAction={() => {
                  handleTransactionItemAction(item.data)
                }}
              />
            )
          case ItemType.DateSeparator:
            return <DateSeparatorItem date={item.data} />
          default:
            return null
        }
      },
      [data, handleTransactionItemAction, onDeleteMessage],
    )

    return (
      <FlatList
        ListFooterComponent={renderFooter}
        data={data}
        initialNumToRender={20}
        keyExtractor={keyExtractor}
        py={3}
        ref={listRef}
        renderItem={renderItem}
        inverted
        onEndReached={onLoadMore}
        onEndReachedThreshold={0.4}
      />
    )
  },
)

export default MessageList
