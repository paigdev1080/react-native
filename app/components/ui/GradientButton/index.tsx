import React from 'react'
import { pick } from '@styled-system/props'
import { useTheme } from 'styled-components'
import { MarginProps } from 'styled-system'

import { Container, Content, iconTintColor } from './styles'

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
  const theme = useTheme()

  return (
    <Container {...pick(restProps)} onPress={onPress} onPressIn={onPressIn} onPressOut={onPressOut}>
      <Content secondary={secondary} small={small} square={square}>
        {icon({ tintColor: iconTintColor({ disabled, theme }) })}
      </Content>
    </Container>
  )
}

export default GradientButton
