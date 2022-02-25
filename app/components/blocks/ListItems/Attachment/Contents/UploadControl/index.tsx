import React, { useEffect, useState } from 'react'
import { AnimatedCircularProgress } from 'react-native-circular-progress'

import { crossSmallIcon } from 'assets/images'

import { Icon } from 'components/ui'

import { Container, CONTAINER_SIZE, ProgressContainer } from './styles'

type Props = {
  attachment?: Api.ChatAttachment
  onPress?: () => void
}

function AttachmentListItemImageContentUploadControl({ attachment, onPress }: Props) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (attachment) {
      // eslint-disable-next-line no-param-reassign
      attachment.progressUpdated = setProgress
    }

    return () => {
      if (attachment) {
        // eslint-disable-next-line no-param-reassign
        attachment.progressUpdated = undefined
      }
    }
  }, [attachment])

  return (
    <Container onPress={onPress}>
      <ProgressContainer>
        <AnimatedCircularProgress
          fill={progress}
          lineCap="round"
          size={CONTAINER_SIZE}
          tintColor="#ffffff"
          width={3}
        />
      </ProgressContainer>
      <Icon glyph={crossSmallIcon} size={10} />
    </Container>
  )
}

export default AttachmentListItemImageContentUploadControl
