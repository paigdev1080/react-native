import React, { useEffect, useRef } from 'react'
import { Animated } from 'react-native'

import { Text } from 'components/ui'

import { CoverIndicator, EmptyCircle, Indicator } from './styles'

type Props = {
  progress: number
  seconds: number
  size: number
  borderWidth: number
  barColor: string
  borderColor: string
}

const CircularProgressBar = ({
  progress,
  seconds,
  size,
  borderWidth,
  barColor,
  borderColor,
  ...restProps
}: Props) => {
  const animatedProgress = useRef(new Animated.Value(0)).current

  const animateProgress = useRef((toValue) => {
    Animated.spring(animatedProgress, { toValue, useNativeDriver: true }).start()
  }).current

  useEffect(() => {
    animateProgress(progress)
  }, [animateProgress, progress])

  const firstIndicatorRotate = animatedProgress.interpolate({
    inputRange: [0, 50],
    outputRange: ['0deg', '180deg'],
    extrapolate: 'clamp',
  })

  const secondIndicatorRotate = animatedProgress.interpolate({
    inputRange: [0, 100],
    outputRange: ['0deg', '360deg'],
    extrapolate: 'clamp',
  })

  const secondIndicatorVisibility = animatedProgress.interpolate({
    inputRange: [0, 49, 50, 100],
    outputRange: [0, 0, 1, 1],
    extrapolate: 'clamp',
  })

  return (
    <EmptyCircle borderColor={borderColor} borderWidth={borderWidth} height={size} width={size}>
      <Indicator
        barColor={barColor}
        borderWidth={borderWidth}
        height={size}
        style={{ transform: [{ rotate: firstIndicatorRotate }] }}
        width={size}
      />
      <CoverIndicator
        borderColor={borderColor}
        borderWidth={borderWidth}
        height={size}
        width={size}
      >
        <Text fontSize={16} style={{ transform: [{ rotate: '45deg' }] }} alignCenter semiBold>
          {seconds}s
        </Text>
      </CoverIndicator>
      <Indicator
        barColor={barColor}
        borderWidth={borderWidth}
        height={size}
        style={{
          transform: [{ rotate: secondIndicatorRotate }],
          opacity: secondIndicatorVisibility,
        }}
        width={size}
      />
    </EmptyCircle>
  )
}

export default CircularProgressBar
