import React, { useMemo, useState } from 'react'
import Video, { OnProgressData } from 'react-native-video'

import Utils from 'utils'

import { Column, Row } from 'components/new/ui'
import { Text } from 'components/ui'

import { Bubble } from '../../Elements'
import Bar from './Bar'
import { PlaybackState } from './constants'
import PlayButton from './PlayButton'

interface Meta {
  duration: number
}

type Props = {
  extended?: boolean
  incoming?: boolean
  message: Api.ChatMessage
  onLongPress?: () => void
}

const DEFAULT_TIME_TEXT = Utils.Audio.mSS(0)

function AudioMessageType({ message, incoming = false, extended = false, onLongPress }: Props) {
  const [playbackState, setPlaybackState] = useState<PlaybackState>(PlaybackState.Initial)
  const [progress, setProgress] = useState(0)
  const [playbackText, setPlaybackText] = useState(DEFAULT_TIME_TEXT)

  const nickname = message.user ? Utils.User.getNickname(message.user) : ''
  const attachment = message.attachments[0]
  const trackUrl = attachment?.content?.url

  const meta: Meta | undefined = useMemo(
    () =>
      typeof attachment?.meta === 'string' ? JSON.parse(attachment.meta) : attachment?.meta || {},
    [attachment],
  )

  const durationText = useMemo(
    () => (meta?.duration ? Utils.Audio.mSS(meta.duration) : DEFAULT_TIME_TEXT),
    [meta],
  )

  const handleAction = () => {
    switch (playbackState) {
      case PlaybackState.Initial:
        setPlaybackState(PlaybackState.Processing)
        break
      case PlaybackState.Pause:
        setPlaybackState(PlaybackState.Play)
        break
      case PlaybackState.Processing:
        setPlaybackState(PlaybackState.Initial)
        break
      case PlaybackState.Play:
        setPlaybackState(PlaybackState.Pause)
        break
      default:
        break
    }
  }

  const handleAudioEnd = () => {
    setPlaybackState(PlaybackState.Initial)
    setProgress(1)

    setTimeout(() => {
      try {
        setProgress(0)
        setPlaybackText(DEFAULT_TIME_TEXT)
      } catch (error) {} // eslint-disable-line no-empty
    }, 100)
  }

  const handleAudioLoad = () => {
    setPlaybackState(PlaybackState.Play)
  }

  const handleAudioProgress = (data: OnProgressData) => {
    if (!meta?.duration) return

    const playbackMillis = data.currentTime * 1000
    const durationMillis = meta.duration

    setProgress(
      typeof durationMillis === 'number' && durationMillis > 0
        ? playbackMillis / durationMillis
        : 0,
    )
    setPlaybackText(Utils.Audio.mSS(playbackMillis))
  }

  return (
    <Bubble incoming={incoming} p={3} stretch onLongPress={() => onLongPress?.()}>
      {incoming && extended && (
        <Text color="accent" fontSize={0} mb={3} medium>
          {nickname}
        </Text>
      )}

      <Row>
        <PlayButton incoming={incoming} playbackState={playbackState} onPress={handleAction} />

        <Column ml={3} justifyCenter stretch>
          <Bar incoming={incoming} progress={progress} />

          <Row mt={2} justifyBetween>
            <Text color={incoming ? 'text' : 'textContrast'} fontSize={0}>
              {playbackText}
            </Text>
            <Text color={incoming ? 'text' : 'textContrast'} fontSize={0}>
              {durationText}
            </Text>
          </Row>
        </Column>
      </Row>

      {playbackState !== PlaybackState.Initial && (
        <Video
          paused={playbackState === PlaybackState.Pause}
          source={{ uri: trackUrl }}
          onEnd={handleAudioEnd}
          onLoad={handleAudioLoad}
          onProgress={handleAudioProgress}
        />
      )}
    </Bubble>
  )
}

export default AudioMessageType
