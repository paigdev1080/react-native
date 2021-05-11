import React from 'react'

import { Row, Text } from 'components/ui'

import { Container } from './styles'

type Props = {
  title: string
  renderAccessory?: () => Element
  renderIcon: () => Element
  onPress?: () => void
}

function Option({ title, renderIcon, renderAccessory, onPress }: Props) {
  return (
    <Container px={6} onPress={onPress}>
      <Row mr={3} width={24} justifyCenter>
        {renderIcon()}
      </Row>

      <Text numberOfLines={1} stretch>
        {title}
      </Text>

      {renderAccessory?.()}
    </Container>
  )
}

export default Option
