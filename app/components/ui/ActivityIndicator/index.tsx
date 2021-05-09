import React from 'react'
import { pick } from '@styled-system/props'
import { MarginProps } from 'styled-system'

import { Container } from './styles'

type Props = MarginProps & {
  idle?: boolean
  offline?: boolean
  online?: boolean
}

// WTF ??!?!?! it's no activity indicator !!
function OnlineIndicator({ online = false, offline = false, idle = false, ...restProps }: Props) {
  return <Container {...pick(restProps)} idle={idle} offline={offline} online={online} />
}

export default OnlineIndicator
