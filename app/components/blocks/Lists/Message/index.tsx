import React, {
  ComponentProps,
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react'
import { ListRenderItem } from 'react-native'

import transform from 'lodash/transform'

import { ChatMessageKind, ChatMessageSystemKind } from 'constants/values'

import { useApp } from 'services/app'
import { deleteAttachment } from 'services/data'
import t, { useScopedI18n } from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import DateMessageItem from 'components/blocks/ListItems/DateMessage'
import SystemMessageItem from 'components/blocks/ListItems/SystemMessage'
import TransactionMessageItem from 'components/blocks/ListItems/TransactionMessage'
import UserMessageItem from 'components/blocks/ListItems/UserMessage'
import { ActionSheet, ActivityIndicator, Column } from 'components/new/ui'
import { FlatList } from 'components/ui'

type Item =
  | { id: string; type: 'Date'; data: string }
  | { id: string; type: 'User'; data: Api.ChatMessage }
  | { id: string; type: 'System'; data: Api.ChatMessage }
  | { id: string; type: 'Transaction'; data: Api.ChatMessage }

enum SheetOptionId {
  DeleteAttachment = 1,
  DeleteMessage,
  EditMessage,
  Reply,
}

interface SheetOption {
  id: SheetOptionId
  title: string
}

interface ItemMeta {
  sameUser: boolean
  incoming: boolean
  mb?: number
  pl?: number
  pr?: number
}

function getItemMeta(item: Item, prevItem: Item | null, viewerId?: string) {
  const itemPersonalized = item.type === 'User' || item.type === 'Transaction'
  const prevItemPersonalized = prevItem?.type === 'User' || prevItem?.type === 'Transaction'
  const bothPersonalized = itemPersonalized && prevItemPersonalized
  const sameUser = bothPersonalized ? Utils.Chat.isSameUser(item.data, prevItem.data) : false
  const incoming = itemPersonalized ? item.data.userId !== viewerId : false
  const meta: ItemMeta = { sameUser, incoming }

  if (itemPersonalized) {
    if (prevItem) meta.mb = prevItemPersonalized ? 3 : 4
    meta.pl = incoming ? 5 : 11
    meta.pr = incoming ? 11 : 5
  } else if (item.type === 'System') {
    if (prevItem) meta.mb = 4
    meta.pl = 5
    meta.pr = 5
  } else if (item.type === 'Date') {
    if (prevItem) meta.mb = 4
  }

  return meta
}

type Props = ComponentProps<typeof FlatList> & {
  actionsDisabled?: boolean
  extended?: boolean
  loadingMore?: boolean
  messages?: Api.ChatMessage[]
  onAttachmentPresent?: (message: Api.ChatMessage, attachment?: App.ChatAttachment) => void
  onDeleteMessage?: (message: Api.ChatMessage) => void
  onEditMessage?: (message: Api.ChatMessage) => void
  onLoadMore?: () => void
  onMessageReply?: (message: Api.ChatMessage, attachment?: App.ChatAttachment) => void
  onSystemMessageAction?: (message: Api.ChatMessage) => void
  onURLPresent?: (url: string) => void
}

interface Ref {
  scrollTo: (payload: { offset: number; animated?: boolean }) => void
  scrollToBottom: (animated?: boolean) => void
}

const MessageList = forwardRef<Ref, Props>(
  (
    {
      messages = [],
      extended = false,
      actionsDisabled = false,
      loadingMore = false,
      onAttachmentPresent,
      onDeleteMessage,
      onEditMessage,
      onLoadMore,
      onMessageReply,
      onSystemMessageAction,
      onURLPresent,
      ...rest
    },
    ref,
  ) => {
    const listRef = useRef<any>()
    const [currentMessage, setCurrentMessage] = useState<Api.ChatMessage>()
    const [sheetVisible, setSheetVisible] = useState(false)
    const [currentAttachment, setCurrentAttachment] = useState<Api.ChatAttachment>()
    const { viewer } = useApp()
    const s = useScopedI18n('block.lists.message')

    const data = useMemo(
      () =>
        transform<Api.ChatMessage, Item[]>(
          messages,
          (acc, message, index) => {
            const nextMessage = messages[index + 1] || null
            const sameDate = Utils.Chat.isSameDate(message, nextMessage)

            if (message.kind === ChatMessageKind.System) {
              if (
                message.systemKind === ChatMessageSystemKind.SendCrypto ||
                message.systemKind === ChatMessageSystemKind.RequestCrypto
              ) {
                acc.push({
                  id: `Transaction-${message.transactionId || message.requestCryptoId}`,
                  type: 'Transaction',
                  data: message,
                })
              } else {
                acc.push({ id: `Participant-${message.id}`, type: 'System', data: message })
              }
            } else {
              acc.push({ id: `User-${message.id}`, type: 'User', data: message })
            }

            if (!sameDate) {
              acc.push({ id: `Date-${index}`, type: 'Date', data: message.createdAt })
            }
          },
          [],
        ),
      [messages],
    )

    const sheetOptions = useMemo(() => {
      if (!currentMessage) return []

      const result: SheetOption[] = []

      if (currentMessage.userId === viewer?.id) {
        if (currentAttachment) {
          result.push({
            id: SheetOptionId.DeleteAttachment,
            title: s('action.message.option.deleteAttachment'),
          })
        }
        result.push({
          id: SheetOptionId.DeleteMessage,
          title: s('action.message.option.deleteMessage'),
        })
        if (currentMessage.content) {
          result.push({
            id: SheetOptionId.EditMessage,
            title: s('action.message.option.editMessage'),
          })
        }
      }
      result.push({
        id: SheetOptionId.Reply,
        title: s('action.message.option.reply'),
      })

      return result
    }, [currentAttachment, currentMessage, viewer, s])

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

    const handleMessageActions = useCallback(
      (message: Api.ChatMessage, attachment?: Api.ChatAttachment) => {
        if (actionsDisabled) return

        setCurrentMessage(message)
        setCurrentAttachment(attachment)
        setSheetVisible(true)
      },
      [actionsDisabled],
    )

    const handleAttachmentPresent = useCallback(
      (message: Api.ChatMessage, attachment: Api.ChatAttachment) => {
        onAttachmentPresent?.(message, attachment)
      },
      [onAttachmentPresent],
    )

    const handleDeleteAttachment = useCallback(async () => {
      if (!currentAttachment) return

      try {
        await deleteAttachment(currentAttachment)
      } catch (error: any) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      } finally {
        setCurrentAttachment(undefined)
      }
    }, [currentAttachment])

    const handleSheetClose = useCallback(
      (optionId) => {
        setSheetVisible(false)

        if (!currentMessage) return

        switch (optionId) {
          case SheetOptionId.DeleteAttachment:
            handleDeleteAttachment().then()
            break
          case SheetOptionId.DeleteMessage:
            onDeleteMessage?.(currentMessage)
            break
          case SheetOptionId.EditMessage:
            onEditMessage?.(currentMessage)
            break
          case SheetOptionId.Reply:
            onMessageReply?.(currentMessage, currentAttachment)
            break
          default:
            break
        }
      },
      [
        currentAttachment,
        currentMessage,
        handleDeleteAttachment,
        onDeleteMessage,
        onEditMessage,
        onMessageReply,
      ],
    )

    const renderItem = useCallback<ListRenderItem<Item>>(
      ({ item, index }) => {
        const prevItem = data[index - 1] || null
        const { sameUser, incoming, mb, pl, pr } = getItemMeta(item, prevItem, viewer?.id)

        switch (item.type) {
          case 'User':
            return (
              <UserMessageItem
                extended={extended}
                incoming={incoming}
                item={item.data}
                mb={mb}
                pl={pl}
                pr={pr}
                sameUser={sameUser}
                onAttachmentPresent={(attachment: Api.ChatAttachment) => {
                  handleAttachmentPresent(item.data, attachment)
                }}
                onMessageActions={(attachment?: Api.ChatAttachment) => {
                  handleMessageActions(item.data, attachment)
                }}
                onURLPresent={onURLPresent}
              />
            )
          case 'Transaction':
            return (
              <TransactionMessageItem
                extended={extended}
                incoming={incoming}
                item={item.data}
                mb={mb}
                pl={pl}
                pr={pr}
                onAction={() => {
                  onSystemMessageAction?.(item.data)
                }}
              />
            )
          case 'System':
            return <SystemMessageItem item={item.data} mb={mb} pl={pl} pr={pr} />
          case 'Date':
            return <DateMessageItem item={item.data} mb={mb} />
          default:
            return null
        }
      },
      [
        data,
        extended,
        viewer?.id,
        onURLPresent,
        onSystemMessageAction,
        handleAttachmentPresent,
        handleMessageActions,
      ],
    )

    const renderFooter = useCallback(() => {
      if (!loadingMore) return null

      return (
        <Column mb={4} alignCenter>
          <ActivityIndicator color="accent" size={24} />
        </Column>
      )
    }, [loadingMore])

    return (
      <>
        <FlatList
          {...rest}
          ListFooterComponent={renderFooter}
          data={data}
          initialNumToRender={15}
          py={5}
          ref={listRef}
          renderItem={renderItem}
          inverted
          onEndReached={loadingMore ? undefined : onLoadMore}
          onEndReachedThreshold={loadingMore ? undefined : 0.4}
        />

        <ActionSheet
          options={sheetOptions}
          title={s('action.message.title')}
          visible={sheetVisible}
          onClose={handleSheetClose}
        />
      </>
    )
  },
)

export default MessageList
