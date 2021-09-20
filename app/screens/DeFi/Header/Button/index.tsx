import React from 'react'

import { Text } from 'components/ui'

import { Container } from './styles'

type Props = {
  title?: string
  onPress?: () => void
}

const DeFiScreenHeaderButton = ({ title, onPress }: Props) => (
  <Container px={4} py={3} tertiary onPress={onPress}>
    <Text color="textContrast" numberOfLines={1}>
      {title}
    </Text>
  </Container>
)

DeFiScreenHeaderButton.defaultProps = {
  title: undefined,
  onPress: undefined,
}

export default DeFiScreenHeaderButton
