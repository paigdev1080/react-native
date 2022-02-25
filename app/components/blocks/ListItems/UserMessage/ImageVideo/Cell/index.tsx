import React, { useCallback } from 'react'

import { ChatAttachmentKind, Event } from 'constants/enums'

import EventBus from 'services/eventBus'

import ImageCell from './Image'
import { ContainerProps } from './styles'
import VideoCell from './Video'

type Props = ContainerProps & {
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
    return <ImageCell {...rest} attachment={attachment} />
  }

  if (attachment.kind === ChatAttachmentKind.Video) {
    return <VideoCell {...rest} attachment={attachment} onUploadCancel={handleUploadCancel} />
  }

  return null
}

export default Cell
