import React, { useMemo, useRef } from 'react'

import { ChatAttachmentKind } from 'constants/enums'

import { useAttachmentContent } from 'services/data'

import { GridContainer, GridContainerProps, Image, Video } from './styles'

type Props = GridContainerProps & {
  item: Api.ChatAttachment
  onPress?: () => void
}

function ChannelAttachmentListMediaItem({ item, onPress, ...rest }: Props) {
  const videoRef = useRef<any>(null)
  const filename = useAttachmentContent(item)

  const content = useMemo(() => {
    if (!filename) return null

    switch (item.kind) {
      case ChatAttachmentKind.Video:
        return (
          <Video
            ref={videoRef}
            resizeMode="cover"
            source={{ uri: filename }}
            paused
            onLoad={() => {
              videoRef.current?.seek(0.1)
            }}
          />
        )
      default:
        return <Image source={{ uri: filename }} />
    }
  }, [item, filename])

  return (
    <GridContainer {...rest} onPress={onPress}>
      {content}
    </GridContainer>
  )
}

export default ChannelAttachmentListMediaItem
