import React from 'react'

import PauseCircleFilled from 'assets/images/pauseCircleFilled.svg'
import PlayCircleFilled from 'assets/images/playCircleFilled.svg'

import { ActivityIndicator, Column } from 'components/new/ui'

import { PlaybackState } from '../constants'

type Props = {
  incoming?: boolean
  playbackState?: PlaybackState
}

function PlayButton({ playbackState, incoming = false }: Props) {
  const color = incoming ? 'accent' : 'textContrast'
  const innerColor = incoming ? 'accentLight' : 'accent'

  switch (playbackState) {
    case PlaybackState.Pause:
      return <PlayCircleFilled fill={color} />
    case PlaybackState.Play:
      return <PauseCircleFilled fill={color} />
    case PlaybackState.Processing:
      return (
        <Column backgroundColor={color} size="32px" circle>
          <ActivityIndicator color={innerColor} size={16} />
        </Column>
      )
    default:
      return null
  }
}

export default PlayButton
