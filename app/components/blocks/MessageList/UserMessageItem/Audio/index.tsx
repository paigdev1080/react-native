import React, { useCallback, useMemo, useState } from 'react'
import Video from 'react-native-video'

import Utils from 'utils'

import { AudioBar, Row, Text } from 'components/ui'

import { Bubble } from '../styles'
import PlayButton from './PlayButton'
import { Content, CONTENT_HEIGHT } from './styles'

type Props = {
  attachment?: Api.ChatAttachment
  incoming?: boolean
  onLongPress?: () => void
}

const DEFAULT_TIME_TEXT = '0:00'

// TODO: proof of concept
function UserMessageItemAudio({ attachment, incoming, onLongPress }: Props) {
  const [state, setState] = useState(PlayButton.State.Paused)
  const [progress, setProgress] = useState(0)
  const [currentTimeText, setCurrentTimeText] = useState(DEFAULT_TIME_TEXT)

  const durationText = useMemo(() => {
    if (!attachment?.meta?.duration) return DEFAULT_TIME_TEXT

    return Utils.Audio.mSS(attachment.meta.duration)
  }, [attachment])

  const handleAction = useCallback(() => {
    switch (state) {
      case PlayButton.State.Paused:
        setState(PlayButton.State.Waiting)
        break
      case PlayButton.State.Playing:
      case PlayButton.State.Waiting:
        setState(PlayButton.State.Paused)
        break
      default:
        break
    }
  }, [state])

  const handleAudioEnd = useCallback(() => {
    setState(PlayButton.State.Paused)
    setProgress(0)
    setCurrentTimeText(DEFAULT_TIME_TEXT)
  }, [])

  const handleProgress = useCallback(
    (event) => {
      if (!attachment?.meta?.duration) return

      const currentMillis = event.currentTime * 1000
      setProgress(currentMillis / attachment.meta.duration)
      setCurrentTimeText(Utils.Audio.mSS(currentMillis))
    },
    [attachment],
  )

  return (
    <Row>
      <PlayButton mr={3} size={CONTENT_HEIGHT} state={state} onPress={handleAction} />
      <Bubble incoming={incoming} onLongPress={onLongPress}>
        <Content pt={3} px={4}>
          <AudioBar height={15} progress={progress} seekDisabled thumbHidden />
          <Row justifyBetween>
            <Text color="textSecondary" fontSize={10}>
              {currentTimeText}
            </Text>
            <Text color="textSecondary" fontSize={10}>
              {durationText}
            </Text>
          </Row>
        </Content>
      </Bubble>

      {state !== PlayButton.State.Paused && (
        <Video
          source={{ uri: attachment?.content?.url }}
          audioOnly
          onEnd={handleAudioEnd}
          onLoad={() => {
            setState(PlayButton.State.Playing)
          }}
          onProgress={handleProgress}
        />
      )}
    </Row>
  )
}

export default UserMessageItemAudio
