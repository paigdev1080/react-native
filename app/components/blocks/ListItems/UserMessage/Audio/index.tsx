import React, { useState } from 'react'

import Utils from 'utils'

import { Row } from 'components/new/ui'
import { Text } from 'components/ui'

import { Bubble } from '../styles'
import { PlaybackState } from './constants'
import PlayButton from './PlayButton'

type Props = {
  extended?: boolean
  incoming?: boolean
  message: Api.ChatMessage
}

function AudioMessage({ message, incoming = false, extended = false }: Props) {
  const [playbackState, setPlaybackState] = useState<PlaybackState>(PlaybackState.Pause)
  const nickname = message.user ? Utils.User.getNickname(message.user) : ''

  return (
    <Bubble incoming={incoming} p={3}>
      {incoming && extended && (
        <Text color="accent" fontSize={0} mb={2} medium>
          {nickname}
        </Text>
      )}

      <Row alignCenter>
        <PlayButton incoming={incoming} playbackState={playbackState} />
      </Row>
    </Bubble>
  )
}

export default AudioMessage
