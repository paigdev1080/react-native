import React, { useMemo } from 'react'

import { useAttachmentContent } from 'services/data'

import { Image, ListItemCheckbox } from 'components/ui'

import { Cover, SelectionContainer } from './styles'
import UploadControl from './UploadControl'

function AttachmentListItemImageContent({
  attachment,
  dimensions,
  selected,
  selecting,
  onCancel,
}: AttachmentListItemContentProps) {
  const filename = useAttachmentContent(attachment)
  const dimensionsProps = useMemo(() => {
    if (dimensions?.size) {
      return { size: dimensions.size }
    }

    return { width: dimensions?.width, height: dimensions?.height }
  }, [dimensions])

  return (
    <>
      <Image {...dimensionsProps} source={{ uri: filename }} />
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

export default AttachmentListItemImageContent
