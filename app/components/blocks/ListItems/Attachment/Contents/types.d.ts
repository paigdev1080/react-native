declare type AttachmentListItemDimensions = {
  size?: number
  width?: number
  height?: number
}

declare type VideoAttachmentContentProps = {
  controls?: boolean
}

declare type AttachmentListItemContentProps = {
  attachment?: App.ChatAttachment
  dimensions?: AttachmentListItemDimensions
  selected?: boolean
  selecting?: boolean
  video?: VideoAttachmentContentProps // TODO: rename
  onCancel?: () => void
}
