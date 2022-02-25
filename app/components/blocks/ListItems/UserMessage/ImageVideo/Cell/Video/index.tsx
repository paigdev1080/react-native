import React, { useRef } from 'react'
import { Platform } from 'react-native'
import { pick } from '@styled-system/props'

import PlayCircleFilled from 'assets/images/playCircleFilled.svg'

import { useAttachmentContent } from 'services/data'

import UploadControl from 'components/blocks/ListItems/UserMessage/ImageVideo/Cell/UploadControl'
import { Column } from 'components/new/ui'

import { Container, ContainerProps } from '../styles'
import { Video } from './styles'

type Props = ContainerProps & {
  attachment: Api.ChatAttachment
  ratio: number
  onLongPress?: () => void
  onPress?: () => void
  onUploadCancel?: () => void
}

function VideoCell({
  attachment,
  ratio,
  stretch,
  onPress,
  onLongPress,
  onUploadCancel,
  ...rest
}: Props) {
  const videoRef = useRef<any>()
  const filename = useAttachmentContent(attachment)

  const handleVideoLoad = () => {
    // NOTE: because android posters don't work
    if (Platform.OS !== 'android') return

    videoRef.current?.seek(0.1)
  }

  return (
    <Container
      {...pick(rest)}
      aspectRatio={ratio}
      stretch={stretch}
      onLongPress={() => onLongPress?.()}
      onPress={() => onPress?.()}
    >
      {!!filename && (
        <Video
          ref={videoRef}
          resizeMode="cover"
          source={{ uri: filename }}
          paused
          onLoad={handleVideoLoad}
        />
      )}

      <Column absoluteFill alignCenter justifyCenter>
        {attachment.isUpload ? (
          <UploadControl attachment={attachment} onPress={onUploadCancel} />
        ) : (
          <PlayCircleFilled fill="textContrast" height={40} width={40} />
        )}
      </Column>
    </Container>
  )
}

export default VideoCell
