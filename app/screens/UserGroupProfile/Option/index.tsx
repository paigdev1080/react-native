import React from 'react'

import { Text } from 'components/ui'

import { Container } from './styles'

type Props = {
  title: string
  value?: string | number
  onPress?: () => void
}

function Option({ title, value, onPress }: Props) {
  return (
    <Container px={5} onPress={onPress}>
      <Text numberOfLines={1} medium stretch>
        {title}
      </Text>
      <Text color="textSecondary" numberOfLines={1} medium>
        {value}
      </Text>
    </Container>
  )
}

export default Option
