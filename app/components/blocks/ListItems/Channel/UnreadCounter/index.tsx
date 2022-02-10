import React from 'react'
import { pick } from '@styled-system/props'

import { Container, ContainerProps, Value } from './styles'

type Props = ContainerProps & {
  count: number
}

function UnreadCounter({ count, ...rest }: Props) {
  const value = count > 99 ? '99+' : count

  return (
    <Container {...pick(rest)} px={3}>
      <Value semiBold>{value}</Value>
    </Container>
  )
}

export default UnreadCounter
