import React, { useMemo } from 'react'
import { pick } from '@styled-system/props'

import { ActivityIndicator, Container, ContainerProps, PauseIcon, PlayIcon } from './styles'

enum State {
  Paused,
  Waiting,
  Playing,
}

type Props = ContainerProps & {
  size?: number
  state?: State
  onPress?: () => void
}

// NOTE: extract to 'components/blocks' if needed
function UserMessageItemAudioPlayButton({ state, onPress, ...rest }: Props) {
  const content = useMemo(() => {
    switch (state) {
      case State.Paused:
        return <PlayIcon />
      case State.Playing:
        return <PauseIcon />
      case State.Waiting:
        return <ActivityIndicator />
      default:
        return undefined
    }
  }, [state])

  return (
    <Container {...pick(rest)} onPress={onPress}>
      {content}
    </Container>
  )
}

UserMessageItemAudioPlayButton.defaultProps = {
  size: 44,
  state: State.Paused,
}

UserMessageItemAudioPlayButton.State = State

export default UserMessageItemAudioPlayButton
