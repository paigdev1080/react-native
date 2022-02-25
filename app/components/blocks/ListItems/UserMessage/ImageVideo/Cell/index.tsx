import React from 'react'

import { ChatAttachmentKind } from 'constants/enums'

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
  if (attachment.kind === ChatAttachmentKind.Image) {
    return <ImageCell {...rest} attachment={attachment} />
  }

  if (attachment.kind === ChatAttachmentKind.Video) {
    return <VideoCell {...rest} attachment={attachment} />
  }

  return null
}

export default Cell
