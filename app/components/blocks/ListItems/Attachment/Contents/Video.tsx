import React, { useMemo } from 'react'
import { StyleSheet } from 'react-native'
import Video from 'react-native-video'

import { useAttachmentContent } from 'services/data'

import { SelectionContainer } from 'components/blocks/ListItems/Attachment/Contents/styles'
import { ListItemCheckbox } from 'components/ui'

function AttachmentListItemVideoContent({
  attachment,
  dimensions,
  selected,
  selecting,
}: AttachmentListItemContentProps) {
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

  return (
    <>
      {!!filename && <Video source={{ uri: filename }} style={style.video} paused />}
      {selecting && (
        <SelectionContainer bottom={2} left={2}>
          <ListItemCheckbox selected={selected} />
        </SelectionContainer>
      )}
    </>
  )
}

export default AttachmentListItemVideoContent
