import React from 'react'

import { Text } from 'components/ui'

import { Container } from './styles'

type Props = {
  text?: string
}

function SeparationTextLine({ text }: Props) {
  return (
    <Container pb={3} pl={5} pt={3}>
      <Text color="textSection" fontSize={1} semiBold>
        {text}
      </Text>
    </Container>
  )
}

export default SeparationTextLine
