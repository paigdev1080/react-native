import React from 'react'

import { Text } from 'components/ui'

import { Container } from './styles'

type Props = {
  small: boolean
  title: string
  onPress: () => void
}

function Button({ title, small, onPress }: Props) {
  return (
    <Container px={small ? 2 : 5} small={small} onPress={onPress}>
      <Text color="textContrast" fontSize={small ? 0 : 1} numberOfLines={1} semiBold>
        {title}
      </Text>
    </Container>
  )
}

export default Button
