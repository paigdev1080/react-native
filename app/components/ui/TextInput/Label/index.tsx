import React, { useEffect, useMemo } from 'react'
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'

import { useTheme } from 'services/theme'

import { Container, getContainerAnimatedValues, Text } from './styles'

interface Props {
  active: boolean
  label: string
}

const Label = ({ label, active }: Props) => {
  const position = useSharedValue(0)
  const theme = useTheme()
  const containerValues = useMemo(() => getContainerAnimatedValues(theme), [theme])

  useEffect(() => {
    const nextValue = active ? 1 : 0

    if (position.value !== nextValue) {
      position.value = withTiming(nextValue)
    }
  }, [active]) // eslint-disable-line react-hooks/exhaustive-deps

  const containerStyle = useAnimatedStyle(
    () => ({
      transform: [
        {
          translateY: interpolate(
            position.value,
            [0, 1],
            [containerValues.translateY, containerValues.translateYActive],
          ),
        },
        {
          scale: interpolate(
            position.value,
            [0, 1],
            [containerValues.scale, containerValues.scaleActive],
          ),
        },
      ],
    }),
    [containerValues],
  )

  return (
    <Container active={active} as={Animated.View} style={containerStyle}>
      <Text active={active} light>
        {label}
      </Text>
    </Container>
  )
}

export default Label
