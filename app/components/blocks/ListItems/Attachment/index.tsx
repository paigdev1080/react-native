import React, { useEffect, useMemo } from 'react'
import { pick } from '@styled-system/props'

import { ChatAttachmentKind } from 'constants/enums'

import { ImageContent, VideoContent } from './Contents'
import { Container, ContainerProps } from './styles'

type Props = ContainerProps & {
  attachment?: Api.ChatAttachment
  disabled?: boolean
  selected?: boolean
  selecting?: boolean
  video?: VideoAttachmentContentProps
  onLongPress?: () => void
  onPress?: () => void
}

function AttachmentListItem({
  attachment,
  disabled,
  dimensions,
  rounded,
  selected,
  selecting,
  video,
  onLongPress,
  onPress,
  ...rest
}: Props) {
  const Content = useMemo(() => {
    switch (attachment?.kind) {
      case ChatAttachmentKind.Animation:
      case ChatAttachmentKind.Image:
        return ImageContent
      case ChatAttachmentKind.Video:
        return VideoContent
      default:
        return undefined
    }
  }, [attachment])

  return (
    <Container
      {...pick(rest)}
      {...dimensions}
      disabled={disabled}
      rounded={rounded}
      onLongPress={onLongPress}
      onPress={onPress}
    >
      {!!Content && (
        <Content
          attachment={attachment}
          dimensions={dimensions}
          selected={selected}
          selecting={selecting}
          video={video}
        />
      )}
    </Container>
  )
}

export default AttachmentListItem
