import React, { useMemo } from 'react'
import { pick } from '@styled-system/props'

import { ChatAttachmentKind } from 'constants/enums'

import { useAttachmentContent } from 'services/data'

import { Container, ContainerProps, Image } from './styles'

type Props = ContainerProps & {
  attachment: Api.ChatAttachment
  ratio: number
  onLongPress?: () => void
  onPress?: () => void
}

function Cell({ attachment, ratio, stretch, onPress, onLongPress, ...rest }: Props) {
  const filename = useAttachmentContent(attachment)

  const content = useMemo(() => {
    if (attachment.kind === ChatAttachmentKind.Image) {
      return <Image source={{ uri: filename }} />
    }

    return null
  }, [attachment, filename])

  return (
    <Container
      {...pick(rest)}
      aspectRatio={ratio}
      stretch={stretch}
      onLongPress={() => onLongPress?.()}
      onPress={() => onPress?.()}
    >
      {content}
    </Container>
  )
}

export default Cell
