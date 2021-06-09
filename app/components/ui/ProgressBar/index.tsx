import React from 'react'
import { pick } from '@styled-system/props'
import { PaddingProps } from 'styled-system'

import { Bar, BarBackground, Container } from './styles'

type Props = PaddingProps & {
  right: number
}

const ProgressBar = ({ right, ...restProps }: Props) => (
  <Container {...pick(restProps)}>
    <BarBackground>
      <Bar right={`${right}%`} />
    </BarBackground>
  </Container>
)

export default ProgressBar
