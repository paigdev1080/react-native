import React from 'react'
import { pick } from '@styled-system/props'

import { Container, ContainerProps, Title } from './styles'

type Props = ContainerProps & {
  title?: string
  onPress?: () => void
  primary?: boolean
  secondary?: boolean
  stretch?: boolean
}

function Button({ title, onPress, primary, secondary, stretch, ...rest }: Props) {
  return (
    <Container
      {...pick(rest)}
      primary={primary}
      secondary={secondary}
      stretch={stretch}
      tertiary
      onPress={onPress}
    >
      <Title color="textContrast" numberOfLines={1} primary={primary} secondary={secondary}>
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
}

export default Button
