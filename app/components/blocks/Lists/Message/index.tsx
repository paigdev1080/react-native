import React, { ComponentProps, useCallback, useMemo, useState } from 'react'
import { ListRenderItem } from 'react-native'

import { FlatList } from 'components/ui'

type Props = ComponentProps<typeof FlatList> & {
  messages?: App.ChatMessage[]
}

function MessageList({ messages = [] }: Props) {
  const renderMessage = useCallback<ListRenderItem<Api.ChatMessage>>(({ item }) => {
    console.log(item)
    return null
  }, [])

  return <FlatList data={messages} renderItem={renderMessage} />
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
//       <FlatList
//         {...rest}
//         ItemSeparatorComponent={ItemSeparator}
//         data={participants}
//         renderItem={renderUser}
//         onEndReached={loadingMore || !hasMore ? undefined : onLoadMore}
//         onEndReachedThreshold={loadingMore || !hasMore ? undefined : 0.4}
//       />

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
