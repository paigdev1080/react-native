import React, { useCallback, useState } from 'react'
import { pick } from '@styled-system/props'
import { useTheme } from 'styled-components'
import { MarginProps } from 'styled-system'

import { Container, CONTAINER_ACTIVE_OPACITY, Content, iconTintColor } from './styles'

type Props = MarginProps & {
  disabled?: boolean
  icon?: ({ tintColor: string }) => JSX.Element
  secondary?: boolean
  third?: boolean
  small?: boolean
  square?: boolean
  onPress?: () => void
  onPressIn?: () => void
  onPressOut?: () => void
  onTouchMove?: (move: { x: number; y: number }) => void
}

function GradientButton({
  icon,
  disabled = false,
  secondary = false,
  third = false,
  small = false,
  square = false,
  onPress,
  onPressIn,
  onPressOut,
  onTouchMove,
  ...restProps
}: Props) {
  const [opacity, setOpacity] = useState(1.0)
  const theme = useTheme()

  const handlePressIn = useCallback(() => {
    setOpacity(CONTAINER_ACTIVE_OPACITY)

    if (disabled === false) {
      onPressIn?.()
    }
  }, [disabled, onPressIn])

  const handleMove = useCallback(
    ({ nativeEvent }) => {
      onTouchMove?.({ x: nativeEvent.locationX, y: nativeEvent.locationY })
    },
    [onTouchMove],
  )

  const handlePressOut = useCallback(() => {
    setOpacity(1.0)
    if (disabled === false) {
      onPressOut?.()
      onPress?.()
    }
  }, [disabled, onPress, onPressOut])

  return (
    <Container
      {...pick(restProps)}
      opacity={opacity}
      onMoveShouldSetResponder={() => true}
      onResponderEnd={handlePressOut}
      onResponderMove={handleMove}
      onResponderStart={handlePressIn}
      onStartShouldSetResponder={() => true}
    >
      <Content
        disabled={disabled}
        secondary={secondary}
        small={small}
        square={square}
        third={third}
      >
        {icon && icon({ tintColor: iconTintColor({ disabled, theme }) })}
      </Content>
    </Container>
  )
}

export default GradientButton
