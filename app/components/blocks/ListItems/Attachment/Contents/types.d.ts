declare type AttachmentListItemDimensions = {
  size?: number
  width?: number
  height?: number
}

declare type VideoAttachmentContentProps = {
  controls?: boolean
}

declare type AttachmentListItemContentProps = {
  attachment?: Api.ChatAttachment
  dimensions?: AttachmentListItemDimensions
  selected?: boolean
  selecting?: boolean
  video?: VideoAttachmentContentProps // TODO: rename
  onCancel?: () => void
}
