import React, { useMemo } from 'react'
import { pick } from '@styled-system/props'

import { ChatAttachmentKind } from 'constants/enums'

import { ImageContent } from './Contents'
import { Container, ContainerProps } from './styles'

type Props = ContainerProps & {
  attachment?: Api.ChatAttachment
  onPress?: () => void
}

function AttachmentListItem({ attachment, dimensions, rounded, onPress, ...rest }: Props) {
  const Content = useMemo(() => {
    switch (attachment?.kind) {
      case ChatAttachmentKind.Image:
        return ImageContent
      default:
        return undefined
    }
  }, [attachment])

  return (
    <Container {...pick(rest)} {...dimensions} rounded={rounded} onPress={onPress}>
      {!!Content && <Content attachment={attachment} dimensions={dimensions} />}
    </Container>
  )
}

export default AttachmentListItem
