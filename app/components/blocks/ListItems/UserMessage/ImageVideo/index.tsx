import React from 'react'

type Props = {
  extended?: boolean
  incoming?: boolean
  message: Api.ChatMessage
}

function ImageVideoMessage({ message }: Props) {
  return null
}

export default ImageVideoMessage

// import React, { useMemo } from 'react'

// import { AttachmentListItem } from 'components/blocks/ListItems'
// import { Row, Text } from 'components/ui'

// import { Container, CONTAINER_SIZE, ITEM_SIZE, MoreCover } from './styles'

// type Props = {
//   attachments?: App.ChatAttachment[]
//   onLongPress?: (attachment: App.ChatAttachment) => void
//   onPress?: (attachment: App.ChatAttachment) => void
// }

// function UserMessageItemImageVideo({ attachments, onLongPress, onPress }: Props) {
//   const content = useMemo(() => {
//     if (!attachments) return null

//     const renderAttachment = (attachment: Api.ChatAttachment, dimensions: any) => (
//       <AttachmentListItem
//         attachment={attachment}
//         dimensions={dimensions}
//         rounded
//         onLongPress={() => {
//           onLongPress?.(attachment)
//         }}
//         onPress={() => {
//           onPress?.(attachment)
//         }}
//       />
//     )

//     if (attachments.length === 1) {
//       return renderAttachment(attachments[0], { size: CONTAINER_SIZE })
//     }

//     if (attachments.length === 2) {
//       return (
//         <>
//           {renderAttachment(attachments[0], { width: CONTAINER_SIZE, height: ITEM_SIZE })}
//           {renderAttachment(attachments[1], { width: CONTAINER_SIZE, height: ITEM_SIZE })}
//         </>
//       )
//     }

//     if (attachments.length === 3) {
//       return (
//         <>
//           <Row height={ITEM_SIZE} justifyBetween>
//             {renderAttachment(attachments[0], { width: ITEM_SIZE, height: ITEM_SIZE })}
//             {renderAttachment(attachments[1], { width: ITEM_SIZE, height: ITEM_SIZE })}
//           </Row>
//           {renderAttachment(attachments[2], { width: CONTAINER_SIZE, height: ITEM_SIZE })}
//         </>
//       )
//     }

//     if (attachments.length > 3) {
//       return (
//         <>
//           <Row height={ITEM_SIZE} justifyBetween>
//             {renderAttachment(attachments[0], { width: ITEM_SIZE, height: ITEM_SIZE })}
//             {renderAttachment(attachments[1], { width: ITEM_SIZE, height: ITEM_SIZE })}
//           </Row>
//           <Row height={ITEM_SIZE} justifyBetween>
//             {renderAttachment(attachments[2], { width: ITEM_SIZE, height: ITEM_SIZE })}
//             <Row>
//               {renderAttachment(attachments[3], { width: ITEM_SIZE, height: ITEM_SIZE })}
//               {attachments.length > 4 && (
//                 <MoreCover
//                   onPress={() => {
//                     const attachment = attachments[3]
//                     if (attachment.isUpload) return

//                     onPress?.(attachment)
//                   }}
//                 >
//                   <Text color="textContrast" fontSize={3} semiBold>
//                     +{attachments.length - 4}
//                   </Text>
//                 </MoreCover>
//               )}
//             </Row>
//           </Row>
//         </>
//       )
//     }

//     return null
//   }, [attachments, onLongPress, onPress])

//   return <Container>{content}</Container>
// }

// export default UserMessageItemImageVideo
