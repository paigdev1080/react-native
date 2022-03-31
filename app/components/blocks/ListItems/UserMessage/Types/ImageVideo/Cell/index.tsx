import React, { ComponentProps, useCallback } from 'react'

import { ChatAttachmentKind, Event } from 'constants/enums'

import EventBus from 'services/eventBus'

import { Container } from './Elements'
import { ImageCellType, VideoCellType } from './Types'

type Props = ComponentProps<typeof Container> & {
  attachment: Api.ChatAttachment
  ratio: number
  onLongPress?: () => void
  onPress?: () => void
}

function Cell({ attachment, ...rest }: Props) {
  const handleUploadCancel = useCallback(() => {
    EventBus.trigger(Event.AttachmentUploadStop, attachment?.content.url)
  }, [attachment])

  if (attachment.kind === ChatAttachmentKind.Image) {
    return <ImageCellType {...rest} attachment={attachment} onUploadCancel={handleUploadCancel} />
  }

  if (attachment.kind === ChatAttachmentKind.Video) {
    return <VideoCellType {...rest} attachment={attachment} onUploadCancel={handleUploadCancel} />
  }

  return null
}

export default Cell
