import React, { useEffect, useState } from 'react'

import CheckmarkIcon from 'assets/images/checkmark.svg'
import CrossIcon from 'assets/images/cross.svg'

import { Column } from 'components/new/ui'

import { Container, Progress } from './styles'

type Props = {
  attachment: Api.ChatAttachment
  onPress?: () => void
}

function UploadControl({ attachment, onPress }: Props) {
  const [progress, setProgress] = useState(0)
  const done = progress === 100

  useEffect(() => {
    attachment.progressUpdated = setProgress // eslint-disable-line no-param-reassign

    return () => {
      attachment.progressUpdated = undefined // eslint-disable-line no-param-reassign
    }
  }, [attachment])

  return (
    <Container done={done} onPress={() => onPress?.()}>
      {!done && (
        <Column absoluteFill alignCenter justifyCenter>
          <Progress fill={progress} tintColor="textContrast" />
        </Column>
      )}

      {done ? (
        <CheckmarkIcon fill="textContrast" height={14} width={19} />
      ) : (
        <CrossIcon fill="textContrast" />
      )}
    </Container>
  )
}

export default UploadControl
