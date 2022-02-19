import React from 'react'
import { pick } from '@styled-system/props'

import { Text } from 'components/ui'

import { Container, ContainerProps } from './styles'

type Props = ContainerProps & {
  count: number
}

function UnreadCounter({ count, ...rest }: Props) {
  const value = count > 99 ? '99+' : count

  return (
    <Container {...pick(rest)} px={3}>
      <Text color="textContrast" fontSize={0} semiBold>
        {value}
      </Text>
    </Container>
  )
}

export default UnreadCounter
