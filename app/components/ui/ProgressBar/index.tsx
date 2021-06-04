import React from 'react'

import { Bar, BarBackground, Container } from './styles'

type Props = {
  width: number
}

const ProgressBar = ({ width }: Props) => (
  <Container>
    <BarBackground />
    <Bar width={width} />
  </Container>
)

export default ProgressBar
