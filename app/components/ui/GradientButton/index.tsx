import React, { useCallback, useState } from 'react'
// import { PanResponder } from 'react-native'
import { pick } from '@styled-system/props'
import { useTheme } from 'styled-components'
import { MarginProps } from 'styled-system'

import { Container, CONTAINER_ACTIVE_OPACITY, Content, iconTintColor } from './styles'

type Props = MarginProps & {
  disabled?: boolean
  icon: ({ tintColor: string }) => JSX.Element
  secondary?: boolean
  small?: boolean
  square?: boolean
  onPress?: () => void
  onPressIn?: () => void
  onPressOut?: () => void
}

// TODO: finish pan responder to allow touch position detection (move in/out)
function GradientButton({
  icon,
  disabled = false,
  secondary = false,
  small = false,
  square = false,
  onPress,
  onPressIn,
  onPressOut,
  ...restProps
}: Props) {
  const [opacity, setOpacity] = useState(1.0)
  const theme = useTheme()

  // const panResponder = useRef(
  //   PanResponder.create({
  //     onStartShouldSetPanResponder: () => true,
  //     onStartShouldSetPanResponderCapture: () => true,
  //     onMoveShouldSetPanResponder: () => true,
  //     onMoveShouldSetPanResponderCapture: () => true,
  //     onPanResponderStart: () => {
  //       setOpacity(CONTAINER_ACTIVE_OPACITY)
  //       onPressIn?.()
  //     },
  //     onPanResponderMove: (event) => {
  //       // console.log('move')
  //     },
  //     onPanResponderEnd: () => {
  //       setOpacity(1.0)
  //       onPressOut?.()
  //       onPress?.()
  //     },
  //   }),
  // ).current

  const handlePressIn = useCallback(() => {
    setOpacity(CONTAINER_ACTIVE_OPACITY)
    onPressIn?.()
  }, [onPressIn])

  const handlePressOut = useCallback(() => {
    setOpacity(1.0)
    onPressOut?.()
  }, [onPressOut])

  return (
    <Container
      {...pick(restProps)}
      opacity={opacity}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
    >
      <Content secondary={secondary} small={small} square={square}>
        {icon({ tintColor: iconTintColor({ disabled, theme }) })}
      </Content>
    </Container>
  )
}

export default GradientButton
