import React, { useCallback, useState } from 'react'
import Video from 'react-native-video'

import { AudioBar } from 'components/ui'

import { Bubble } from '../styles'
import PlayButton from './PlayButton'
import { Container, Content, CONTENT_HEIGHT } from './styles'

type Props = {
  attachment?: Api.ChatAttachment
  incoming?: boolean
}

// TODO: proof of concept
function UserMessageItemAudio({ attachment, incoming }: Props) {
  const [state, setState] = useState(PlayButton.State.Paused)

  const handleAction = useCallback(() => {
    switch (state) {
      case PlayButton.State.Paused:
        setState(PlayButton.State.Playing)
        break
      case PlayButton.State.Playing:
        setState(PlayButton.State.Paused)
        break
      default:
        break
    }
  }, [state])

  return (
    <Container>
      <PlayButton mr={3} size={CONTENT_HEIGHT} state={state} onPress={handleAction} />
      <Bubble incoming={incoming}>
        <Content pt={3} px={4}>
          <AudioBar height={15} progress={0.3} seekDisabled thumbHidden />
        </Content>
      </Bubble>

      {state === PlayButton.State.Playing && (
        <Video
          source={{ uri: attachment?.content?.url }}
          audioOnly
          onEnd={() => {
            setState(PlayButton.State.Paused)
          }}
        />
      )}
    </Container>
  )
}

export default UserMessageItemAudio
