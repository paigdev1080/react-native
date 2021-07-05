import React, { useMemo } from 'react'

import { ChatAttachmentKind } from 'constants/enums'

import { ImageContent } from './Contents'
import { Container, ContainerProps } from './styles'

type Props = ContainerProps & {
  attachment?: Api.ChatAttachment
}

function AttachmentListItem({ attachment, dimensions, rounded }: Props) {
  const Content = useMemo(() => {
    switch (attachment?.kind) {
      case ChatAttachmentKind.Image:
        return ImageContent
      default:
        return undefined
    }
  }, [attachment])

  return (
    <Container {...dimensions} rounded={rounded}>
      {!!Content && <Content attachment={attachment} dimensions={dimensions} />}
    </Container>
  )
}

export default AttachmentListItem
