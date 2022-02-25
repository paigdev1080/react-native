import React from 'react'
import { pick } from '@styled-system/props'

import PlayCircleFilled from 'assets/images/playCircleFilled.svg'

import { useAttachmentContent } from 'services/data'

import { Container, ContainerProps } from '../styles'
import { PlayButtonContainer, Video } from './styles'

type Props = ContainerProps & {
  attachment: Api.ChatAttachment
  ratio: number
  onLongPress?: () => void
  onPress?: () => void
}

function VideoCell({ attachment, ratio, stretch, onPress, onLongPress, ...rest }: Props) {
  const filename = useAttachmentContent(attachment)

  return (
    <Container
      {...pick(rest)}
      aspectRatio={ratio}
      stretch={stretch}
      onLongPress={() => onLongPress?.()}
      onPress={() => onPress?.()}
    >
      {!!filename && <Video resizeMode="cover" source={{ uri: filename }} paused />}
      <PlayButtonContainer>
        <PlayCircleFilled fill="textContrast" />
      </PlayButtonContainer>
    </Container>
  )
}

export default VideoCell
