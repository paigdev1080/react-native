import React, { useEffect, useRef, useState } from 'react'
import { Animated, Easing } from 'react-native'

import { IndicatorLine, IndicatorRow } from './styles'

type Props = {
  height?: number
  count?: number
  index?: number
}

function Indicator({ height, count, index }: Props) {
  const [contentWidth, setWidth] = useState(1)
  const animation = useRef(new Animated.Value(0)).current
  const AnimatedLine = Animated.createAnimatedComponent(IndicatorLine)

  const lineWidth = count ? contentWidth / count : 0

  useEffect(() => {
    Animated.timing(animation, {
      duration: 250,
      useNativeDriver: true,
      easing: Easing.in(Easing.linear),
      toValue: (index || 0) * lineWidth,
    }).start()
  }, [count, animation, index, lineWidth])

  const onLayout = (event) => {
    const { width } = event.nativeEvent.layout
    setWidth(width)
  }

  return (
    <IndicatorRow onLayout={onLayout}>
      <AnimatedLine
        height={height}
        style={{ transform: [{ translateX: animation }] }}
        width={lineWidth}
      />
    </IndicatorRow>
  )
}

Indicator.defaultProps = {
  height: 2,
  count: 2,
  index: 0,
}

export default Indicator
