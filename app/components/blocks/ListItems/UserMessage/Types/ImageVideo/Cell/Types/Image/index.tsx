import React, { ComponentProps } from 'react'
import { pick } from '@styled-system/props'

import { useAttachmentContent } from 'services/data'

import { Column } from 'components/new/ui'

import { Container, UploadControl } from '../../Elements'
import { Image } from './styles'

type Props = ComponentProps<typeof Container> & {
  attachment: Api.ChatAttachment
  ratio: number
  onLongPress?: () => void
  onPress?: () => void
  onUploadCancel?: () => void
}

function ImageCellType({
  attachment,
  ratio,
  stretch,
  onPress,
  onLongPress,
  onUploadCancel,
  ...rest
}: Props) {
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
      {attachment.isUpload && (
        <Column absoluteFill alignCenter justifyCenter>
          <UploadControl attachment={attachment} onPress={onUploadCancel} />
        </Column>
      )}
    </Container>
  )
}

export default ImageCellType
