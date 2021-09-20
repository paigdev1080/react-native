import React from 'react'

import { Text } from 'components/ui'

import { Container } from './styles'

type Props = {
  title?: string
  onPress?: () => void
}

function DeFiScreenHeaderButton({ title, onPress }: Props) {
  return (
    <Container onPress={onPress}>
      <Text color="textContrast" numberOfLines={1}>
        {title}
      </Text>
    </Container>
  )
}

DeFiScreenHeaderButton.defaultProps = {
  title: undefined,
  onPress: undefined,
}

export default DeFiScreenHeaderButton
