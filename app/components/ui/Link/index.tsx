import React, { useCallback, useState } from 'react'
import { StyleProp, ViewStyle } from 'react-native'
import { pick } from '@styled-system/props'

import { useTheme } from 'services/theme'

import { Container, ContainerProps, iconTintColor, LeftIcon, RightIcon, Title } from './styles'

type Props = ContainerProps & {
  bold?: boolean
  center?: boolean
  disabled?: boolean
  leftIcon?: ({ tintColor: string }) => JSX.Element
  light?: boolean
  neutral?: boolean
  rightIcon?: ({ tintColor: string }) => JSX.Element
  stretch?: boolean
  style?: StyleProp<ViewStyle>
  title?: string
  onPress?: () => void
}

function Link({
  bold,
  center,
  disabled,
  leftIcon,
  light,
  neutral,
  rightIcon,
  stretch,
  style,
  title,
  onPress,
  ...restProps
}: Props) {
  const [pressed, setPressed] = useState(false)
  const theme = useTheme()

  const handlePressIn = useCallback(() => {
    setPressed(true)
  }, [])

  const handlePressOut = useCallback(() => {
    setPressed(false)
  }, [])

  if (!title) {
    return null
  }

  return (
    <Container
      {...pick(restProps)}
      center={center}
      pressed={pressed}
      stretch={stretch}
      style={style}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
    >
      {leftIcon && (
        <LeftIcon>{leftIcon({ tintColor: iconTintColor({ pressed, disabled, theme }) })}</LeftIcon>
      )}

      <Title
        bold={bold}
        center={center}
        disabled={disabled}
        light={light}
        neutral={neutral}
        pressed={pressed}
      >
        {title}
      </Title>

      {rightIcon && (
        <RightIcon>
          {rightIcon({ tintColor: iconTintColor({ pressed, disabled, neutral, theme }) })}
        </RightIcon>
      )}
    </Container>
  )
}

Link.defaultProps = {
  bold: undefined,
  center: undefined,
  disabled: undefined,
  leftIcon: undefined,
  light: undefined,
  neutral: undefined,
  rightIcon: undefined,
  title: undefined,
  stretch: undefined,
  style: undefined,
  onPress: undefined,
}

export default Link
