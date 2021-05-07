import React from 'react'

import { Text } from 'components/ui'

import { Container } from './styles'

type Props = {
  title: string
  onPress: () => void
}

function Button({ title, onPress }: Props) {
  return (
    <Container px={5} onPress={onPress}>
      <Text color="textContrast" numberOfLines={1} semiBold>
        {title}
      </Text>
    </Container>
  )
}

export default Button
