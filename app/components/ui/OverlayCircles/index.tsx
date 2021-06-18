import React from 'react'
import { pick } from '@styled-system/props'
import { BottomProps, MarginProps, TopProps } from 'styled-system'

import { Icon } from 'components/ui'

import { Circle, Container } from './styles'

type Props = MarginProps &
  BottomProps &
  TopProps & {
    small?: boolean
    iconProps: any
  }

function OverlayCircles({ small, iconProps, ...restProps }: Props) {
  return (
    <Container {...pick(restProps)}>
      <Circle color="screen.transaction.circle.0.color" size={small ? 64 : 89} />
      <Circle color="screen.transaction.circle.1.color" size={small ? 52 : 71} />
      <Circle color="screen.transaction.circle.2.color" size={small ? 40 : 54} />
      <Icon {...iconProps} />
    </Container>
  )
}

export default OverlayCircles
