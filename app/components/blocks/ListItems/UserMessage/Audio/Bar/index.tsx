import React, { ComponentProps, useMemo } from 'react'
import { pick } from '@styled-system/props'

import { Row } from 'components/new/ui'

import { ProgressTrack, Track } from './styles'

type Props = ComponentProps<typeof Row> & {
  incoming?: boolean
  progress?: number
}

function Bar({ incoming = false, progress = 0, ...rest }: Props) {
  const progressPercentage = useMemo(() => `${progress * 100}%`, [progress])

  return (
    <Row {...pick(rest)} height="4px" alignCenter stretch>
      <Track incoming={incoming} />
      <ProgressTrack incoming={incoming} width={progressPercentage} />
    </Row>
  )
}

export default Bar
