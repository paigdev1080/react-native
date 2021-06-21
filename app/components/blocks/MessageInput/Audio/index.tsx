import React, { useEffect } from 'react'
import { pick } from '@styled-system/props'
import { Duration } from 'luxon'
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated'

import { Dot, Text } from 'components/ui'

import { Container, ContainerProps } from './styles'

type Props = ContainerProps & {
  // Duration in milliseconds
  duration?: number
}

const DURATION_FORMAT = 'mm:ss,SS'

function formatDuration(duration?: number) {
  return Duration.fromMillis(duration ?? 0)
    .toFormat(DURATION_FORMAT)
    .substring(0, DURATION_FORMAT.length)
}

function MessageInputAudio({ duration, ...rest }: Props) {
  const dotOpacity = useSharedValue(0)

  useEffect(() => {
    dotOpacity.value = withRepeat(
      withTiming(1, { duration: 550, easing: Easing.elastic() }),
      0,
      true,
    )
  }, [dotOpacity])

  const animatedStyle = useAnimatedStyle(() => ({ opacity: dotOpacity.value }))

  return (
    <Container {...pick(rest)}>
      <Animated.View style={animatedStyle}>
        <Dot color="genericPrimary" />
      </Animated.View>
      <Text ml={3}>{formatDuration(duration)}</Text>
    </Container>
  )
}

export default MessageInputAudio
