import React from 'react'
import { pick } from '@styled-system/props'
import { PaddingProps, RightProps } from 'styled-system'

import { Bar, BarBackground, Container } from './styles'

type Props = PaddingProps & RightProps

function ProgressBar({ right, ...restProps }: Props) {
  return (
    <Container {...pick(restProps)}>
      <BarBackground>
        <Bar right={`${right}%`} />
      </BarBackground>
    </Container>
  )
}

export default ProgressBar
