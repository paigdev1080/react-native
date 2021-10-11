import React, { memo } from 'react'

import { Text } from 'components/ui'

import { Container } from './styles'

type Props = {
  text: string
}

function Label({ text, ...rest }: Props) {
  return (
    <Container>
      <Text fontSize={0} semiBold>
        {text}%
      </Text>
    </Container>
  )
}

export default memo(Label)
