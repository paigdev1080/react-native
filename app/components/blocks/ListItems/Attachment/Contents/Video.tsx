import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { StyleSheet } from 'react-native'
// import { createThumbnail } from 'react-native-create-thumbnail'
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
  const [paused, setPaused] = useState(true)
  // const [poster, setPoster] = useState<string | undefined>(undefined)

  const filename = useAttachmentContent(attachment)

  // useEffect(() => {
  //   if (attachment?.kind !== 'VIDEO' || !filename) return
  //
  //   createThumbnail({ url: `file://${filename}` }).then((response) => {
  //     setPoster(response?.path?.replace('file://', ''))
  //   })
  // }, [attachment, filename])
  //
  // useEffect(() => {
  //   console.log('rerender')
  // }, [attachment])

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
      {!!attachment?.isUpload && (
        <Cover>
          <UploadControl attachment={attachment} onPress={onCancel} />
        </Cover>
      )}
    </>
  )
}

export default AttachmentListItemVideoContent
