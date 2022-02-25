import React from 'react'
import { pick } from '@styled-system/props'

import { Container, ContainerProps, Title } from './styles'

type Props = ContainerProps & {
  title?: string
  onPress?: () => void
  primary?: boolean
  secondary?: boolean
  stretch?: boolean
  disabled?: boolean
}

function Button({ disabled, title, onPress, primary, secondary, stretch, ...rest }: Props) {
  return (
    <Container
      {...pick(rest)}
      disabled={disabled}
      primary={primary}
      secondary={secondary}
      stretch={stretch}
      tertiary
      onPress={onPress}
    >
      <Title
        color="textContrast"
        disabled={disabled}
        numberOfLines={1}
        primary={primary}
        secondary={secondary}
      >
        {title}
      </Title>
    </Container>
  )
}

Button.defaultProps = {
  title: undefined,
  onPress: undefined,
  primary: false,
  secondary: false,
  stretch: false,
  disabled: false,
}

export default Button
