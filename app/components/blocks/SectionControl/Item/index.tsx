import React from 'react'
import { PaddingProps } from 'styled-system'

import { Container, Title } from './styles'

type Props = PaddingProps & {
  active?: boolean
  light?: boolean
  title?: string
  onPress?: () => void
}

function SectionControlItem({ active, light, title, onPress }: Props) {
  return (
    <Container disabled={active} onPress={onPress}>
      <Title active={active} light={light}>
        {title}
      </Title>
    </Container>
  )
}

SectionControlItem.defaultProps = {
  active: false,
  light: false,
  title: undefined,
  onPress: undefined,
}

export default SectionControlItem
