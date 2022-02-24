import React, { useMemo } from 'react'
import { TouchableOpacity } from 'react-native'

import PauseCircleFilled from 'assets/images/pauseCircleFilled.svg'
import PlayCircleFilled from 'assets/images/playCircleFilled.svg'

import { ActivityIndicator, Column } from 'components/new/ui'

import { PlaybackState } from '../constants'

type Props = {
  incoming?: boolean
  playbackState?: PlaybackState
  onPress?: () => void
}

function PlayButton({ playbackState, incoming = false, onPress }: Props) {
  const color = incoming ? 'accent' : 'textContrast'
  const innerColor = incoming ? 'accentLight' : 'accent'

  const content = useMemo(() => {
    switch (playbackState) {
      case PlaybackState.Initial:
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
        return <Column backgroundColor={color} size="32px" circle />
    }
  }, [color, innerColor, playbackState])

  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress}>
      {content}
    </TouchableOpacity>
  )
}

export default PlayButton
