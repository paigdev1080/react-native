import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Platform, StyleSheet } from 'react-native'
import Video from 'react-native-video'

import { Event } from 'constants/enums'

import { useAttachmentContent } from 'services/data'
import EventBus from 'services/eventBus'

import { Cover, SelectionContainer } from 'components/blocks/ListItems/Attachment/Contents/styles'
import UploadControl from 'components/blocks/ListItems/Attachment/Contents/UploadControl'
import { ListItemCheckbox } from 'components/ui'

function AttachmentListItemVideoContent({
  attachment,
  dimensions,
  selected,
  selecting,
  video,
  onCancel,
}: AttachmentListItemContentProps) {
  const videoRef = useRef<any>(null)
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

  const handleLoad = useCallback(() => {
    // NOTE: because android posters don't work
    if (Platform.OS !== 'android') return
    videoRef.current?.seek(0.1)
  }, [])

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
          ref={videoRef}
          resizeMode="contain"
          source={source}
          style={style.video}
          onLoad={handleLoad}
          onPlaybackRateChange={handlePlaybackRateChange}
        />
      )}
      {selecting && (
        <SelectionContainer bottom={2} left={2}>
          <ListItemCheckbox selected={selected} />
        </SelectionContainer>
      )}
      {!!attachment?.isUpload && (
        <Cover>
          <UploadControl attachment={attachment} onPress={onCancel} />
        </Cover>
      )}
    </>
  )
}

export default AttachmentListItemVideoContent
