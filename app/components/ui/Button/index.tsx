import React, { useCallback, useState } from 'react'
import { StyleProp, ViewStyle } from 'react-native'
import { pick } from '@styled-system/props'

import { useTheme } from 'services/theme'

import { Container, ContainerProps, IconContainer, iconTintColor, Indicator, Title } from './styles'

type Props = ContainerProps & {
  circle?: boolean
  disabled?: boolean
  icon?: ({ pressed: boolean, tintColor: string }) => JSX.Element
  loading?: boolean
  outline?: boolean
  small?: boolean
  secondary?: boolean
  stretch?: boolean
  tertiary?: boolean
  title?: string
  style?: StyleProp<ViewStyle>
  onPress?: () => void
}

const Button = ({
  circle,
  disabled,
  icon,
  loading,
  outline,
  secondary,
  small,
  stretch,
  style,
  tertiary,
  title,
  onPress,
  ...restProps
}: Props) => {
  const [pressed, setPressed] = useState(false)
  const theme = useTheme()

  const renderContent = () => {
    if (loading) {
      return <Indicator disabled={disabled} outline={outline} small={small} />
    }

    if (title) {
      return (
        <Title
          disabled={disabled}
          outline={outline}
          pressed={pressed}
          secondary={secondary}
          tertiary={tertiary}
        >
          {title}
        </Title>
      )
    }

    if (icon) {
      return (
        <IconContainer>
          {icon({ pressed, tintColor: iconTintColor({ outline, pressed, disabled, theme }) })}
        </IconContainer>
      )
    }

    return null
  }

  const handlePressIn = useCallback(() => {
    setPressed(true)
  }, [])

  const handlePressOut = useCallback(() => {
    setPressed(false)
  }, [])

  return (
    <Container
      {...pick(restProps)}
      circle={circle}
      disabled={disabled || loading}
      hasIcon={!!icon}
      hasTitle={!!title}
      loading={loading}
      outline={outline}
      pressed={pressed}
      secondary={secondary}
      small={small}
      stretch={stretch}
      style={style}
      tertiary={tertiary}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
    >
      {renderContent()}
    </Container>
  )
}

Button.defaultProps = {
  circle: undefined,
  disabled: undefined,
  icon: undefined,
  loading: undefined,
  title: undefined,
  outline: undefined,
  small: undefined,
  stretch: undefined,
  style: undefined,
  onPress: undefined,
}

export default Button
