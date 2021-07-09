import React, { useCallback, useEffect, useRef, useState } from 'react'
import { PanResponder } from 'react-native'
import { pick } from '@styled-system/props'
import { useSharedValue } from 'react-native-reanimated'

import clamp from 'lodash/clamp'

import { Container, ProgressTrack, Thumb, Track } from './styles'

type Props = {
  height?: number
  progress?: number
  seekDisabled?: boolean
  thumbHidden?: boolean
}

function AudioBar({ height, progress, seekDisabled, thumbHidden, ...rest }: Props) {
  const containerWidth = useRef(0)
  const shared = useSharedValue(0)
  const [thumbPosition, setThumbPosition] = useState(0)

  const updateThumbPosition = useCallback(
    (position: number, force = false) => {
      if (seekDisabled && !force) return

      shared.value = clamp(position, 0, containerWidth.current)
      setThumbPosition(clamp(position, 0, containerWidth.current))
    },
    [containerWidth, seekDisabled, shared],
  )

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onStartShouldSetPanResponderCapture: () => true,
      onMoveShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponderCapture: () => true,
      onPanResponderGrant: (event) => {
        updateThumbPosition(event.nativeEvent.locationX)
      },
      onPanResponderMove: (event) => {
        updateThumbPosition(event.nativeEvent.locationX)
      },
    }),
  ).current

  const handleRowLayout = useCallback(({ nativeEvent }) => {
    containerWidth.current = nativeEvent.layout.width
  }, [])

  useEffect(() => {
    updateThumbPosition((progress ?? 0) * containerWidth.current, true)
  }, [progress, updateThumbPosition])

  return (
    <Container
      {...pick(rest)}
      {...panResponder.panHandlers}
      height={height}
      onLayout={handleRowLayout}
    >
      <Track />
      <ProgressTrack width={thumbPosition} />
      {!thumbHidden && <Thumb position={thumbPosition} />}
    </Container>
  )
}

AudioBar.defaultProps = {
  height: 20,
  progress: 0,
  seekDisabled: false,
  thumbHidden: false,
}

export default AudioBar
