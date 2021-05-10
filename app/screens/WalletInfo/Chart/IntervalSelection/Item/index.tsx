import React from 'react'

import { Container, Content, Title } from './styles'

type Props = {
  selected?: boolean
  title?: string
  onPress?: () => void
}

function IntervalSelectionItem({ selected, title, onPress }: Props) {
  return (
    <Container onPress={onPress}>
      <Content selected={selected}>
        <Title selected={selected}>{title}</Title>
      </Content>
    </Container>
  )
}

IntervalSelectionItem.defaultProps = {
  selected: false,
  title: undefined,
  onPress: undefined,
}

export default IntervalSelectionItem
