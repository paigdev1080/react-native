import React, { useMemo } from 'react'

import { Image } from 'components/ui'

function AttachmentListItemImageContent({
  attachment,
  dimensions,
}: AttachmentListItemContentProps) {
  const dimensionsProps = useMemo(() => {
    if (dimensions?.size) {
      return { size: dimensions.size }
    }

    return { width: dimensions?.width, height: dimensions?.height }
  }, [dimensions])

  return <Image {...dimensionsProps} image={attachment?.content?.url} />
}

export default AttachmentListItemImageContent
