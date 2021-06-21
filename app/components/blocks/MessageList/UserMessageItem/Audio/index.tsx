import React, { ElementRef, useCallback, useRef, useState } from 'react'
import Video from 'react-native-video'

import { Button } from 'components/ui'

import { ATTACHMENT_SIZE, Bubble } from '../styles'
import { Content } from './styles'

type Props = {
  incoming?: boolean
  url?: string
}

enum State {
  Paused,
  Waiting,
  Playing,
}

const BUTTON_TITLE = {
  [State.Paused]: 'Play Audio',
  [State.Playing]: 'Stop',
}

// TODO: proof of concept
function UserMessageItemAudio({ incoming, url }: Props) {
  const videoRef = useRef<ElementRef<typeof Video>>(null)
  const [state, setState] = useState(State.Paused)

  const handleAction = useCallback(() => {
    switch (state) {
      case State.Paused:
        setState(State.Playing)
        break
      case State.Playing:
        setState(State.Paused)
        break
      default:
        break
    }
  }, [state])

  return (
    <Bubble incoming={incoming}>
      <Content>
        <Button
          style={{ width: ATTACHMENT_SIZE }}
          title={BUTTON_TITLE[state]}
          small
          onPress={handleAction}
        />
      </Content>
      {state === State.Playing && (
        <Video
          ref={videoRef}
          source={{ uri: url }}
          audioOnly
          onEnd={() => {
            setState(State.Paused)
          }}
        />
      )}
    </Bubble>
  )
}

export default UserMessageItemAudio
