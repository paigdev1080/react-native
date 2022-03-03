import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { TouchableWithoutFeedback } from 'react-native'
import Animated, {
  Easing,
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'

import { useTheme } from 'services/theme'

import {
  Bubble,
  BUBBLE_ACTIVE_LEFT,
  BUBBLE_INACTIVE_LEFT,
  bubbleColor,
  Content,
  contentColor,
} from './styles'

type Props = {
  value: boolean
  onChange: (value: boolean) => void
}

const ANIMATION_CONFIG = {
  duration: 150,
  easingFunction: Easing.bezier(0.5, 0.01, 0, 1),
}

function Switch({ value = true, onChange }: Props) {
  const [, setCurrentValue] = useState(value)
  const theme = useTheme()
  const animation = useSharedValue(value ? 1 : 0)

  const colors = useMemo(
    () => ({
      bActive: bubbleColor({ theme, active: true }),
      bInactive: bubbleColor({ theme }),
      cActive: contentColor({ theme, active: true }),
      cInactive: contentColor({ theme }),
    }),
    [theme],
  )

  const transition = useDerivedValue(() => withTiming(animation.value, ANIMATION_CONFIG))

  const cColorInterpolation = useDerivedValue(() =>
    interpolateColor(transition.value, [0, 1], [colors.cInactive, colors.cActive]),
  )
  const bColorInterpolation = useDerivedValue(() =>
    interpolateColor(transition.value, [0, 1], [colors.bInactive, colors.bActive]),
  )

  const contentStyle = useAnimatedStyle(() => ({
    backgroundColor: cColorInterpolation.value,
  }))

  const bubbleStyle = useAnimatedStyle(() => ({
    left: interpolate(transition.value, [0, 1], [BUBBLE_INACTIVE_LEFT, BUBBLE_ACTIVE_LEFT]),
    backgroundColor: bColorInterpolation.value,
  }))

  useEffect(() => {
    animation.value = value ? 1 : 0
    setCurrentValue(value)
  }, [value]) // eslint-disable-line react-hooks/exhaustive-deps

  const handlePress = useCallback(() => {
    setCurrentValue((prev) => {
      onChange?.(!prev)
      return !prev
    })
  }, [onChange])

  return (
    <TouchableWithoutFeedback onPress={handlePress}>
      <Content as={Animated.View} style={contentStyle}>
        <Bubble as={Animated.View} style={bubbleStyle} />
      </Content>
    </TouchableWithoutFeedback>
  )
}

export default Switch
