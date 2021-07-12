import React, { useMemo } from 'react'

import { useAttachmentContent } from 'services/data'

import { Image, ListItemCheckbox } from 'components/ui'

import { SelectionContainer } from './styles'

function AttachmentListItemImageContent({
  attachment,
  dimensions,
  selected,
  selecting,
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
    </>
  )
}

export default AttachmentListItemImageContent
