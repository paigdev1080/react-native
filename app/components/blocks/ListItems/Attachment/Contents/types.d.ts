declare type AttachmentListItemDimensions = {
  size?: number
  width?: number
  height?: number
}

declare type AttachmentListItemContentProps = {
  attachment?: Api.ChatAttachment
  dimensions?: AttachmentListItemDimensions
  selected?: boolean
  selecting?: boolean
}
