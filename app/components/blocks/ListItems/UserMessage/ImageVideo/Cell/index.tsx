import React from 'react'
import { pick } from '@styled-system/props'

import { Container, ContainerProps } from './styles'

type Props = ContainerProps & {
  attachment: Api.ChatAttachment
  ratio: number
}

function Cell({ ratio, stretch, ...rest }: Props) {
  return <Container {...pick(rest)} aspectRatio={ratio} stretch={stretch} />
}

export default Cell
