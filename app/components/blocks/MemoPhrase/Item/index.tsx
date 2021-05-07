import React from 'react'
import { pick } from '@styled-system/props'

import { Container, ContainerProps, Index, Title } from './styles'

type Props = ContainerProps & {
  disabled?: boolean
  empty?: boolean
  index?: number
  word?: string
  onPress?: () => void
}

function MemoPhraseItem({ disabled, empty, index, word, onPress, ...rest }: Props) {
  return (
    <Container {...pick(rest)} disabled={disabled || empty} empty={empty} onPress={onPress}>
      {!!index && (
        <Index empty={empty} mr={2}>
          {index}
        </Index>
      )}
      <Title empty={empty}>{word}</Title>
    </Container>
  )
}

MemoPhraseItem.defaultProps = {
  disabled: false,
  empty: false,
  index: undefined,
  word: undefined,
  onPress: undefined,
}

export default MemoPhraseItem
