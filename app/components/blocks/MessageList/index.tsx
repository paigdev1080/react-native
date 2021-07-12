import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react'
import { DateTime } from 'luxon'

import transform from 'lodash/transform'

import Utils from 'utils'

import AttachmentModal from 'components/blocks/AttachmentModal'
import { Column, FlatList } from 'components/ui'

import DateSeparatorItem from './DateSeparatorItem'
import ParticipantItem from './ParticipantItem'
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
  onSystemMessageAction?: (message: Api.ChatMessage) => void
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
  Participant = 'Participant',
  Transaction = 'Transaction',
  UserMessage = 'UserMessage',
}

const MessageList = forwardRef<Ref, Props>(
  (
    {
      loadingMore,
      messages,
      showAvatar,
      onDeleteMessage,
      onEditMessage,
      onLoadMore,
      onSystemMessageAction,
    },
    ref,
  ) => {
    const listRef = useRef<any>()

    const [modalAttachment, setModalAttachment] = useState<Api.ChatAttachment | undefined>(
      undefined,
    )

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
            } else if (
              message.systemKind === 'PARTICIPANT_JOINED' ||
              message.systemKind === 'PARTICIPANT_LEFT'
            ) {
              acc.push({
                showAvatar,
                id: `${ItemType.Participant}-${message.id}`,
                type: ItemType.Participant,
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
        const nextItemUserBased =
          nextItem?.type === ItemType.UserMessage ||
          nextItem?.type === ItemType.Transaction ||
          nextItem?.type === ItemType.Participant

        switch (item.type) {
          case ItemType.UserMessage:
            return (
              <UserMessageItem
                message={item.data}
                nextMessage={nextItemUserBased ? nextItem.data : null}
                showAvatar={item.showAvatar}
                onAttachmentPresent={setModalAttachment}
                onDeleteMessage={onDeleteMessage}
                onEditMessage={onEditMessage}
              />
            )
          case ItemType.Participant:
            return (
              <ParticipantItem
                message={item.data}
                nextMessage={nextItemUserBased ? nextItem.data : null}
                showAvatar={item.showAvatar}
              />
            )
          case ItemType.Transaction:
            return (
              <TransactionItem
                message={item.data}
                nextMessage={nextItemUserBased ? nextItem.data : null}
                showAvatar={item.showAvatar}
                onAction={() => {
                  onSystemMessageAction?.(item.data)
                }}
              />
            )
          case ItemType.DateSeparator:
            return <DateSeparatorItem date={item.data} />
          default:
            return null
        }
      },

      [data, onDeleteMessage, onEditMessage, onSystemMessageAction],
    )

    return (
      <>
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
        <AttachmentModal
          attachment={modalAttachment}
          visible={!!modalAttachment}
          onHide={() => {
            setModalAttachment(undefined)
          }}
        />
      </>
    )
  },
)

export default MessageList
