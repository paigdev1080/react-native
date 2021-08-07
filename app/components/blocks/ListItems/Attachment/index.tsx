import React, { useCallback, useMemo } from 'react'
import { pick } from '@styled-system/props'

import { ChatAttachmentKind, Event } from 'constants/enums'

import EventBus from 'services/eventBus'

import { ImageContent, LinkContent, VideoContent } from './Contents'
import { Container, ContainerProps } from './styles'

type Props = ContainerProps & {
  attachment?: App.ChatAttachment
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
  transparentBackground,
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
      case ChatAttachmentKind.Link:
        return LinkContent
      case ChatAttachmentKind.Video:
        return VideoContent
      default:
        return undefined
    }
  }, [attachment])

  const handleCancel = useCallback(() => {
    EventBus.trigger(Event.AttachmentUploadStop, attachment?.content.url)
  }, [attachment])

  return (
    <Container
      {...pick(rest)}
      {...dimensions}
      disabled={disabled}
      rounded={rounded}
      transparentBackground={transparentBackground}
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
          onCancel={handleCancel}
        />
      )}
    </Container>
  )
}

export default AttachmentListItem
