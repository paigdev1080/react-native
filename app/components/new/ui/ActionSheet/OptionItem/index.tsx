import React, { memo } from 'react'

import { Option, OptionId } from '../types'
import { Container, Title } from './styles'

type Props = {
  item: Option
  // NOTE: Override function to allow parent decide which "id" to use in the callback instead
  onPress?: (id: OptionId) => void
}

function OptionItem({ item, onPress }: Props) {
  return (
    <Container onPress={() => onPress?.(item.id)}>
      <Title destructive={item.destructive} fontSize={2} numberOfLines={1} semiBold>
        {item.title}
      </Title>
    </Container>
  )
}

export default memo(OptionItem)
