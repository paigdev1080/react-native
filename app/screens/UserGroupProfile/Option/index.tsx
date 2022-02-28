import React from 'react'

import { Text } from 'components/ui'

import { Container } from './styles'

type Props = {
  title: string
  renderAccessory?: () => Element
  value?: string
  onPress?: () => void
}

function Option({ title, value, renderAccessory, onPress }: Props) {
  return (
    <Container px={5} onPress={onPress}>
      <Text numberOfLines={1} medium stretch>
        {title}
      </Text>

      <Text color="textSecondary" numberOfLines={1} medium>
        {value}
      </Text>

      {renderAccessory?.()}
    </Container>
  )
}

export default Option
