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

import { useScopedI18n } from 'services/i18n'

import { Dot, Row, Text } from 'components/ui'

import { ChevronIcon, Container, ContainerProps, DeleteIcon } from './styles'

type Props = ContainerProps & {
  cancelling?: boolean
  // Duration in milliseconds
  duration?: number
}

const DURATION_FORMAT = 'mm:ss,SS'

function formatDuration(duration?: number) {
  return Duration.fromMillis(duration ?? 0)
    .toFormat(DURATION_FORMAT)
    .substring(0, DURATION_FORMAT.length)
}

function MessageInputAudio({ cancelling, duration, ...rest }: Props) {
  const dotOpacity = useSharedValue(0)
  const s = useScopedI18n('block.messageInput')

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
        <Dot color="statusNegative" />
      </Animated.View>
      <Text ml={3}>{formatDuration(duration)}</Text>
      <Row pr={10} alignCenter justifyEnd stretch>
        {cancelling ? <DeleteIcon /> : <ChevronIcon />}
        <Text color={cancelling ? 'statusNegative' : 'textSecondary'} ml={4} semiBold={cancelling}>
          {s(cancelling ? 'phrase.cancel' : 'phrase.slideToCancel')}
        </Text>
      </Row>
    </Container>
  )
}

export default MessageInputAudio
