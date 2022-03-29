import React from 'react'
import { pick } from '@styled-system/props'

import Dot from 'components/ui/Dot'

import { Container, ContainerProps, DOT_SIZE } from './styles'

type Props = ContainerProps

function Radio({ selected, ...rest }: Props) {
  return (
    <Container {...pick(rest)} selected={selected}>
      {!!selected && <Dot color="accent" size={DOT_SIZE} />}
    </Container>
  )
}

export default Radio
