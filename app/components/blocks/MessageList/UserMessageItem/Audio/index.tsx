import React, { useCallback, useEffect, useMemo, useState } from 'react'
import Video from 'react-native-video'

import EventBus from 'services/eventBus'

import Utils from 'utils'

import PlayButton from 'components/blocks/PlayButton'
import { AudioBar, Row, Text } from 'components/ui'

import { Bubble } from '../styles'
import { Content, CONTENT_HEIGHT } from './styles'

type Props = {
  attachment?: Api.ChatAttachment
  incoming?: boolean
  onLongPress?: () => void
}

const DEFAULT_TIME_TEXT = '0:00'
const PLAY_EVENT = 'UserMessageItemAudio/Play'

// TODO: extract
function UserMessageItemAudio({ attachment, incoming, onLongPress }: Props) {
  const [state, setState] = useState(PlayButton.State.Paused)
  const [progress, setProgress] = useState(0)
  const [currentTimeText, setCurrentTimeText] = useState(DEFAULT_TIME_TEXT)

  const meta = useMemo(
    () =>
      typeof attachment?.meta === 'string' ? JSON.parse(attachment.meta) : attachment?.meta || {},
    [attachment],
  )

  const durationText = useMemo(
    () => (meta?.duration ? Utils.Audio.mSS(meta.duration) : DEFAULT_TIME_TEXT),
    [meta],
  )

  const handleAction = useCallback(() => {
    switch (state) {
      case PlayButton.State.Paused:
        EventBus.trigger(PLAY_EVENT)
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
      if (!meta?.duration) return

      const currentMillis = event.currentTime * 1000
      setProgress(
        typeof meta?.duration === 'number' && meta?.duration > 0
          ? currentMillis / meta.duration
          : 0,
      )
      setCurrentTimeText(Utils.Audio.mSS(currentMillis))
    },
    [meta],
  )

  useEffect(() => {
    EventBus.on(PLAY_EVENT, handleAudioEnd)

    return () => {
      EventBus.off(PLAY_EVENT)
    }
  }, [handleAudioEnd])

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
