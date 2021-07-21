import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { StyleSheet } from 'react-native'
import Video from 'react-native-video'

import { Event } from 'constants/enums'

import { useAttachmentContent } from 'services/data'
import EventBus from 'services/eventBus'

import { SelectionContainer } from 'components/blocks/ListItems/Attachment/Contents/styles'
import { ListItemCheckbox } from 'components/ui'

function AttachmentListItemVideoContent({
  attachment,
  dimensions,
  selected,
  selecting,
  video,
}: AttachmentListItemContentProps) {
  const [paused, setPaused] = useState(true)

  const filename = useAttachmentContent(attachment)

  const style = useMemo(
    () =>
      StyleSheet.create({
        video: dimensions?.size
          ? { width: dimensions.size, height: dimensions.size }
          : { width: dimensions?.width, height: dimensions?.height },
      }),
    [dimensions],
  )

  const handlePlaybackRateChange = useCallback((event) => {
    setPaused(event.playbackRate === 0)
  }, [])

  useEffect(() => {
    EventBus.on(Event.AttachmentListItemVideoContentStop, () => {
      setPaused(true)
    })

    return () => {
      EventBus.off(Event.AttachmentListItemVideoContentStop)
    }
  }, [])

  const source = useMemo(() => ({ uri: filename }), [filename])

  return (
    <>
      {!!filename && (
        <Video
          controls={video?.controls}
          paused={paused}
          posterResizeMode="cover"
          resizeMode="contain"
          source={source}
          style={style.video}
          onPlaybackRateChange={handlePlaybackRateChange}
        />
      )}
      {selecting && (
        <SelectionContainer bottom={2} left={2}>
          <ListItemCheckbox selected={selected} />
        </SelectionContainer>
      )}
    </>
  )
}

export default AttachmentListItemVideoContent
