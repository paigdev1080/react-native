import React, { ComponentProps } from 'react'
import { pick } from '@styled-system/props'

import { useAttachmentContent } from 'services/data'

import { Container } from '../../Elements'
import { Image } from './styles'

type Props = ComponentProps<typeof Container> & {
  attachment: Api.ChatAttachment
  ratio: number
  onLongPress?: () => void
  onPress?: () => void
}

function ImageCellType({ attachment, ratio, stretch, onPress, onLongPress, ...rest }: Props) {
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

export default ImageCellType
