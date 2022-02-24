import React, {
  ComponentProps,
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react'
import { DateTime } from 'luxon'

import transform from 'lodash/transform'

import { ChatMessageSystemKind } from 'constants/values'

import { useApp } from 'services/app'
import { deleteAttachment } from 'services/data'
import t, { useScopedI18n } from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { ActionSheet } from 'components/new/ui'
import { Column, FlatList } from 'components/ui'

import DateSeparatorItem from './DateSeparatorItem'
import ParticipantItem from './ParticipantItem'
import { Indicator } from './styles'
import TransactionItem from './TransactionItem'
import UserMessageItem from './UserMessageItem'

type Props = {
  actionsDisabled?: boolean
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

enum ActionSheetOption {
  DeleteAttachment = 1,
  DeleteMessage,
  EditMessage,
  Reply,
}

type ActionSheetProps = ComponentProps<typeof ActionSheet>

// TODO: localize
const MessageList = forwardRef<Ref, Props>(
  (
    {
      actionsDisabled,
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
    const [currentAttachment, setCurrentAttachment] = useState<Api.ChatAttachment | undefined>(
      undefined,
    )
    const [currentMessage, setCurrentMessage] = useState<Api.ChatMessage | undefined>(undefined)
    const [actionSheetVisible, setActionSheetVisible] = useState(false)

    const { viewer } = useApp()
    const s = useScopedI18n('block.messageList')

    // const data = useMemo(
    //   () =>
    //     transform(
    //       messages,
    //       (acc: Item[], message, index) => {
    //         const nextMessage = messages[index + 1] || null
    //         const sameDate = Utils.Chat.isSameDate(message, nextMessage)

    //         if (
    //           message.systemKind === ChatMessageSystemKind.SendCrypto ||
    //           message.systemKind === ChatMessageSystemKind.RequestCrypto
    //         ) {
    //           acc.push({
    //             showAvatar,
    //             id: `${ItemType.Transaction}-${message.transactionId || message.requestCryptoId}`,
    //             type: ItemType.Transaction,
    //             data: message,
    //           })
    //         } else if (
    //           message.systemKind === ChatMessageSystemKind.ParticipantJoined ||
    //           message.systemKind === ChatMessageSystemKind.ParticipantLeft
    //         ) {
    //           acc.push({
    //             showAvatar,
    //             id: `${ItemType.Participant}-${message.id}`,
    //             type: ItemType.Participant,
    //             data: message,
    //           })
    //         } else {
    //           acc.push({
    //             showAvatar,
    //             id: `${ItemType.UserMessage}-${message.id}`,
    //             type: ItemType.UserMessage,
    //             data: message,
    //           })
    //         }

    //         if (!sameDate) {
    //           acc.push({
    //             id: `${ItemType.DateSeparator}-${index}`,
    //             type: ItemType.DateSeparator,
    //             data: message.,
    //           })
    //         }
    //       },
    //       [],
    //     ),
    //   [showAvatar, messages],
    // )

    // const keyExtractor = useCallback((item: Item) => item.id, [])

    // const scrollTo = useCallback((options: { animated?: boolean; offset: number }) => {
    //   if (listRef.current && options) {
    //     listRef.current.scrollToOffset(options)
    //   }
    // }, [])

    // const scrollToBottom = useCallback(
    //   (animated = true) => {
    //     scrollTo({ offset: 0, animated })
    //   },
    //   [scrollTo],
    // )

    // const handleMessageActions = useCallback(
    //   (message: Api.ChatMessage) => (attachment?: Api.ChatAttachment) => {
    //     if (actionsDisabled) return

    //     setCurrentMessage(message)
    //     setCurrentAttachment(attachment)
    //     setActionSheetVisible(true)
    //   },
    //   [actionsDisabled],
    // )

    // const handleAttachmentPresent = useCallback(
    //   (message) => (attachment) => {
    //     onAttachmentPresent?.(message, attachment)
    //   },
    //   [onAttachmentPresent],
    // )

    // const handleDeleteAttachment = useCallback(async () => {
    //   if (!currentAttachment) return

    //   try {
    //     await deleteAttachment(currentAttachment)
    //   } catch (error) {
    //     showError({
    //       title: t('common.toastMessage.error.title'),
    //       message: Utils.Error.formatMessage(error.message),
    //     })
    //   } finally {
    //     setCurrentAttachment(undefined)
    //   }
    // }, [currentAttachment])

    // const renderItem = useCallback(
    //   ({ item, index }) => {
    //     const nextItem = data[index - 1] || null
    //     const nextItemUserBased =
    //       nextItem?.type === ItemType.UserMessage ||
    //       nextItem?.type === ItemType.Transaction ||
    //       nextItem?.type === ItemType.Participant

    //     switch (item.type) {
    //       case ItemType.UserMessage:
    //         return (
    //           <UserMessageItem
    //             message={item.data}
    //             nextMessage={nextItemUserBased ? nextItem.data : null}
    //             showAvatar={item.showAvatar}
    //             viewer={viewer}

    //           />
    //         )
    //       case ItemType.Participant:
    //         return (
    //           <ParticipantItem
    //             message={item.data}
    //             nextMessage={nextItemUserBased ? nextItem.data : null}
    //             showAvatar={item.showAvatar}
    //             viewer={viewer}
    //           />
    //         )
    //       case ItemType.Transaction:
    //         return (
    //           <TransactionItem
    //             message={item.data}
    //             nextMessage={nextItemUserBased ? nextItem.data : null}
    //             showAvatar={item.showAvatar}
    //             viewer={viewer}
    //             onAction={() => {
    //               onSystemMessageAction?.(item.data)
    //             }}
    //           />
    //         )
    //       case ItemType.DateSeparator:
    //         return <DateSeparatorItem date={item.data} />
    //       default:
    //         return null
    //     }
    //   },

    //   [
    //     data,
    //     handleAttachmentPresent,
    //     handleMessageActions,
    //     viewer,
    //     onSystemMessageAction,
    //     onURLPresent,
    //   ],
    // )

    // const messageSheetOptions = useMemo(() => {
    //   if (!currentMessage) return []

    //   const result: ActionSheetProps['options'] = []

    //   if (currentMessage.userId === viewer?.id) {
    //     if (currentAttachment) {
    //       result.push({
    //         id: ActionSheetOption.DeleteAttachment,
    //         title: s('action.message.option.deleteAttachment'),
    //       })
    //     }

    //     result.push({
    //       id: ActionSheetOption.DeleteMessage,
    //       title: s('action.message.option.deleteMessage'),
    //     })

    //     if (currentMessage.content) {
    //       result.push({
    //         id: ActionSheetOption.EditMessage,
    //         title: s('action.message.option.editMessage'),
    //       })
    //     }
    //   }

    //   result.push({
    //     id: ActionSheetOption.Reply,
    //     title: s('action.message.option.reply'),
    //   })

    //   return result
    // }, [currentAttachment, currentMessage, viewer, s])

    // const renderFooter = useCallback(() => {
    //   if (!loadingMore) return null

    //   return (
    //     <Column mb={4} alignCenter>
    //       <Indicator />
    //     </Column>
    //   )
    // }, [loadingMore])

    // const handleActionSheetClose = useCallback(
    //   (option) => {
    //     setActionSheetVisible(false)
    //     if (!currentMessage) return

    //     switch (option) {
    //       case ActionSheetOption.DeleteAttachment:
    //         handleDeleteAttachment().then()
    //         break
    //       case ActionSheetOption.DeleteMessage:
    //         onDeleteMessage?.(currentMessage)
    //         break
    //       case ActionSheetOption.EditMessage:
    //         onEditMessage?.(currentMessage)
    //         break
    //       case ActionSheetOption.Reply:
    //         onMessageReply?.(currentMessage, currentAttachment)
    //         break
    //       default:
    //         break
    //     }
    //   },
    //   [
    //     currentAttachment,
    //     currentMessage,
    //     handleDeleteAttachment,
    //     onDeleteMessage,
    //     onEditMessage,
    //     onMessageReply,
    //   ],
    // )

    // useImperativeHandle(ref, () => ({ scrollTo, scrollToBottom }), [scrollTo, scrollToBottom])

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
          title={s('action.message.title')}
          visible={actionSheetVisible}
          onClose={handleActionSheetClose}
        />
      </>
    )
  },
)

export default MessageList
