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

import { useApp } from 'services/app'
import { deleteAttachment } from 'services/data'
import t, { useScopedI18n } from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { ActionSheet, Column, FlatList } from 'components/ui'

import DateSeparatorItem from './DateSeparatorItem'
import ParticipantItem from './ParticipantItem'
import { Indicator } from './styles'
import TransactionItem from './TransactionItem'
import UserMessageItem from './UserMessageItem'

type Props = {
  loadingMore: boolean
  messages: App.ChatMessage[]
  showAvatar: boolean
  onAttachmentPresent?: (message: Api.ChatMessage, attachment?: App.ChatAttachment) => void
  onDeleteMessage?: (message: Api.ChatMessage) => void
  onEditMessage?: (message: Api.ChatMessage) => void
  onLoadMore: () => void
  onMessageReply?: (message: Api.ChatMessage, attachment?: App.ChatAttachment) => void
  onSystemMessageAction?: (message: Api.ChatMessage) => void
  onURLPresent?: (url: string) => void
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

// TODO: localize
const MessageList = forwardRef<Ref, Props>(
  (
    {
      loadingMore,
      messages,
      showAvatar,
      onAttachmentPresent,
      onDeleteMessage,
      onEditMessage,
      onLoadMore,
      onMessageReply,
      onSystemMessageAction,
      onURLPresent,
    },
    ref,
  ) => {
    const listRef = useRef<any>()
    const messageSheetRef = useRef<any>(null)
    const [currentAttachment, setCurrentAttachment] = useState<Api.ChatAttachment | undefined>(
      undefined,
    )
    const [currentMessage, setCurrentMessage] = useState<Api.ChatMessage | undefined>(undefined)

    const { viewer } = useApp()
    const s = useScopedI18n('block.messageList')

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
                data: DateTime.fromISO(message.createdAt).toISODate(),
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

    const handleMessageActions = useCallback(
      (message: Api.ChatMessage) => (attachment?: Api.ChatAttachment) => {
        setCurrentMessage(message)
        setCurrentAttachment(attachment)
        messageSheetRef.current?.show()
      },
      [],
    )

    const handleAttachmentPresent = useCallback(
      (message) => (attachment) => {
        onAttachmentPresent?.(message, attachment)
      },
      [onAttachmentPresent],
    )

    const handleDeleteAttachment = useCallback(async () => {
      if (!currentAttachment) return

      try {
        await deleteAttachment(currentAttachment)
      } catch (error) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      } finally {
        setCurrentAttachment(undefined)
      }
    }, [currentAttachment])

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
                viewer={viewer}
                onAttachmentPresent={handleAttachmentPresent(item.data)}
                onMessageActions={handleMessageActions(item.data)}
                onURLPresent={onURLPresent}
              />
            )
          case ItemType.Participant:
            return (
              <ParticipantItem
                message={item.data}
                nextMessage={nextItemUserBased ? nextItem.data : null}
                showAvatar={item.showAvatar}
                viewer={viewer}
              />
            )
          case ItemType.Transaction:
            return (
              <TransactionItem
                message={item.data}
                nextMessage={nextItemUserBased ? nextItem.data : null}
                showAvatar={item.showAvatar}
                viewer={viewer}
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

      [
        data,
        handleAttachmentPresent,
        handleMessageActions,
        viewer,
        onSystemMessageAction,
        onURLPresent,
      ],
    )

    const messageSheetOptions = useMemo(() => {
      if (!currentMessage) return []

      // TODO: add proper typing
      const result: any[] = []

      if (currentMessage.userId === viewer?.id) {
        if (currentAttachment) {
          result.push({
            label: s('action.message.option.deleteAttachment'),
            onPress: handleDeleteAttachment,
          })
        }

        result.push({
          label: s('action.message.option.deleteMessage'),
          onPress: () => {
            onDeleteMessage?.(currentMessage)
          },
        })
        result.push({
          label: s('action.message.option.editMessage'),
          onPress: () => {
            onEditMessage?.(currentMessage)
          },
        })
      } else {
        result.push({
          label: s('action.message.option.reply'),
          onPress: () => {
            onMessageReply?.(currentMessage, currentAttachment)
          },
        })
      }

      return result
    }, [
      currentAttachment,
      currentMessage,
      handleDeleteAttachment,
      viewer,
      s,
      onDeleteMessage,
      onEditMessage,
      onMessageReply,
    ])

    const renderFooter = useCallback(() => {
      if (!loadingMore) return null

      return (
        <Column mb={4} alignCenter>
          <Indicator />
        </Column>
      )
    }, [loadingMore])

    useImperativeHandle(ref, () => ({ scrollTo, scrollToBottom }), [scrollTo, scrollToBottom])

    return (
      <>
        <FlatList
          ListFooterComponent={renderFooter}
          data={data}
          initialNumToRender={10}
          keyExtractor={keyExtractor}
          py={3}
          ref={listRef}
          renderItem={renderItem}
          inverted
          onEndReached={onLoadMore}
          onEndReachedThreshold={0.4}
        />
        <ActionSheet
          options={messageSheetOptions}
          ref={messageSheetRef}
          title={s('action.message.title')}
        />
      </>
    )
  },
)

export default MessageList
