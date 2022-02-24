import React, { ComponentProps, useCallback, useMemo } from 'react'
import { ListRenderItem } from 'react-native'

import transform from 'lodash/transform'

import { ChatMessageKind, ChatMessageSystemKind } from 'constants/values'

import { useApp } from 'services/app'

import Utils from 'utils'

import DateMessageItem from 'components/blocks/ListItems/DateMessage'
import SystemMessageItem from 'components/blocks/ListItems/SystemMessage'
import UserMessageItem from 'components/blocks/ListItems/UserMessage'
import { FlatList } from 'components/ui'

type Item =
  | { id: string; type: 'Date'; data: string }
  | { id: string; type: 'System'; data: Api.ChatMessage }
  | { id: string; type: 'Transaction'; data: Api.ChatMessage }
  | { id: string; type: 'User'; data: Api.ChatMessage }

type Props = ComponentProps<typeof FlatList> & {
  extended?: boolean
  messages?: Api.ChatMessage[]
  onURLPresent?: (url: string) => void
}

function MessageList({ messages = [], extended = false, onURLPresent, ...rest }: Props) {
  const { viewer } = useApp()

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
              acc.push({
                id: `Participant-${message.id}`,
                type: 'System',
                data: message,
              })
            }
          } else {
            acc.push({
              id: `User-${message.id}`,
              type: 'User',
              data: message,
            })
          }

          if (!sameDate) {
            acc.push({
              id: `Date-${index}`,
              type: 'Date',
              data: message.createdAt,
            })
          }
        },
        [],
      ),
    [messages],
  )

  const renderItem = useCallback<ListRenderItem<Item>>(
    ({ item, index }) => {
      const nextItem = data[index - 1] || null
      const currItemUserBased = item.type === 'User' || item.type === 'Transaction'
      const nextItemUserBased = nextItem?.type === 'User' || nextItem?.type === 'Transaction'
      const userBased = currItemUserBased && nextItemUserBased

      const sameDate = userBased ? Utils.Chat.isSameDate(item.data, nextItem.data) : false
      const sameUser = userBased ? Utils.Chat.isSameUser(item.data, nextItem.data) : false
      const incoming = currItemUserBased ? item.data.userId !== viewer?.id : true

      switch (item.type) {
        case 'User':
          return (
            <UserMessageItem
              extended={extended}
              incoming={incoming}
              item={item.data}
              mb={sameDate ? (sameUser ? 2 : 3) : 0} // eslint-disable-line no-nested-ternary
              pl={incoming ? 5 : 10}
              pr={incoming ? 10 : 5}
              sameUser={sameUser}
              onURLPresent={onURLPresent}
            />
          )
        case 'System':
          return <SystemMessageItem item={item.data} my={3} px={5} />
        case 'Date':
          return <DateMessageItem item={item.data} my={4} />
        default:
          return null
      }
    },
    [data, extended, viewer?.id, onURLPresent],
  )

  return (
    <FlatList
      {...rest}
      data={data}
      initialNumToRender={15}
      py={5}
      renderItem={renderItem}
      inverted
      // onEndReached={loadingMore || !hasMore ? undefined : onLoadMore}
      // onEndReachedThreshold={loadingMore || !hasMore ? undefined : 0.4}
    />
  )
}

export default MessageList

// import { ListRenderItem } from 'react-native'

// import { useApp } from 'services/app'
// import { useScopedI18n } from 'services/i18n'

// import ParticipantItem from 'components/blocks/ListItems/Participant'
// import { ActionSheet } from 'components/new/ui'
// import { FlatList } from 'components/ui'

// import { ItemSeparator } from './styles'

// type Props = ComponentProps<typeof FlatList> & {
//   // actionsDisabled?: boolean
//   // loadingMore: boolean
//   // messages: App.ChatMessage[]
//   // showAvatar: boolean
//   // onAttachmentPresent?: (message: Api.ChatMessage, attachment?: App.ChatAttachment) => void
//   // onDeleteMessage?: (message: Api.ChatMessage) => void
//   // onEditMessage?: (message: Api.ChatMessage) => void
//   // onLoadMore: () => void
//   // onMessageReply?: (message: Api.ChatMessage, attachment?: App.ChatAttachment) => void
//   // onSystemMessageAction?: (message: Api.ChatMessage) => void
//   // onURLPresent?: (url: string) => void
//   // creatorId?: string
//   // hasMore?: boolean
//   // isViewerAdmin?: boolean
//   // loadingMore?: boolean
//   // participants?: Api.ChatParticipant[]
//   // onParticipantAccessChange?: (participant: Api.ChatParticipant, admin: boolean) => void
//   // onParticipantRemove?: (participant: Api.ChatParticipant) => void
//   // onLoadMore?: () => void
// }

// enum ActionSheetOptionId {
//   PromoteToAdmin = 'PromoteToAdmin',
//   DemoteToMember = 'DemoteToMember',
//   Remove = 'Remove',
// }
// interface Option {
//   id: ActionSheetOptionId
//   title: string
// }

// function ParticipantList({
//   participants = [],
//   creatorId,
//   isViewerAdmin = false,
//   hasMore = false,
//   loadingMore = false,
//   onParticipantAccessChange,
//   onParticipantRemove,
//   onLoadMore,
//   ...rest
// }: Props) {
//   const [actionSheetVisible, setActionSheetVisible] = useState(false)
//   const [currentParticipant, setCurrentParticipant] = useState<Api.ChatParticipant>()
//   const { viewer } = useApp()
//   const s = useScopedI18n('block.lists.participant')

//   const actionSheetOptions = useMemo(() => {
//     if (!currentParticipant) return []

//     const result: Option[] = []

//     if (currentParticipant.admin) {
//       result.push({
//         id: ActionSheetOptionId.DemoteToMember,
//         title: s('action.demoteToMember'),
//       })
//     } else {
//       result.push({
//         id: ActionSheetOptionId.PromoteToAdmin,
//         title: s('action.promoteToAdmin'),
//       })
//     }

//     if (currentParticipant.user?.id !== viewer?.id) {
//       result.push({
//         id: ActionSheetOptionId.Remove,
//         title: s('action.remove'),
//       })
//     }

//     return result
//   }, [currentParticipant, viewer?.id, s])

//   const handleSheetClose = useCallback(
//     (optionId?: string | number) => {
//       setActionSheetVisible(false)

//       if (!currentParticipant || !optionId) return

//       switch (optionId as ActionSheetOptionId) {
//         case ActionSheetOptionId.PromoteToAdmin:
//           onParticipantAccessChange?.(currentParticipant, true)
//           break
//         case ActionSheetOptionId.DemoteToMember:
//           onParticipantAccessChange?.(currentParticipant, false)
//           break
//         case ActionSheetOptionId.Remove:
//           onParticipantRemove?.(currentParticipant)
//           break
//         default:
//           break
//       }
//     },
//     [currentParticipant, onParticipantAccessChange, onParticipantRemove],
//   )

//   const handleItemActions = useCallback((item: Api.ChatParticipant) => {
//     setCurrentParticipant(item)
//     setActionSheetVisible(true)
//   }, [])

//   const renderUser = useCallback<ListRenderItem<Api.ChatParticipant>>(
//     ({ item }) => (
//       <ParticipantItem
//         item={item}
//         px={5}
//         showActions={item.user?.id !== creatorId && isViewerAdmin}
//         onActions={() => handleItemActions(item)}
//       />
//     ),
//     [creatorId, isViewerAdmin, handleItemActions],
//   )

//   return (
//     <>
//       <ActionSheet
//         options={actionSheetOptions}
//         title="Member"
//         visible={actionSheetVisible}
//         onClose={handleSheetClose}
//       />
//     </>
//   )
// }

// export default ParticipantList
