import React from 'react'
import { PaddingProps } from 'styled-system'

import { Container, Title } from './styles'

type Props = PaddingProps & {
  active?: boolean
  title?: string
  onPress?: () => void
}

function SectionControlItem({ active, title, onPress }: Props) {
  return (
    <Container disabled={active} onPress={onPress}>
      <Title active={active}>{title}</Title>
    </Container>
  )
}

SectionControlItem.defaultProps = {
  active: false,
  title: undefined,
  onPress: undefined,
}

export default SectionControlItem
