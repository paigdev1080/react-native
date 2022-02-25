import React from 'react'
import { pick } from '@styled-system/props'

import { useAttachmentContent } from 'services/data'

import { Container, ContainerProps } from '../styles'
import { Image } from './styles'

type Props = ContainerProps & {
  attachment: Api.ChatAttachment
  ratio: number
  onLongPress?: () => void
  onPress?: () => void
}

function ImageCell({ attachment, ratio, stretch, onPress, onLongPress, ...rest }: Props) {
  const filename = useAttachmentContent(attachment)

  return (
    <Container
      {...pick(rest)}
      aspectRatio={ratio}
      stretch={stretch}
      onLongPress={() => onLongPress?.()}
      onPress={() => onPress?.()}
    >
      <Image source={{ uri: filename }} />
    </Container>
  )
}

export default ImageCell
