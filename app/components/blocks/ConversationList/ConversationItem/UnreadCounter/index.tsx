import React from 'react'
import { pick } from '@styled-system/props'
import { MarginProps } from 'styled-system'

import { Container, Value } from './styles'

type Props = MarginProps & {
  count: number
}

function UnreadCounter({ count, ...restProps }: Props) {
  const value = count > 99 ? '99+' : count

  return (
    <Container {...pick(restProps)} px={3}>
      <Value bold>{value}</Value>
    </Container>
  )
}

export default UnreadCounter
