import React from 'react'

import { Text } from 'components/ui'

import { Container, IconContainer } from './styles'

type Props = {
  backgroundColor?: string
  icon?: JSX.Element
  title?: string
  onPress?: () => void
}

function WalletScreenHeaderButton({ backgroundColor, icon, title, onPress }: Props) {
  return (
    <Container onPress={onPress}>
      <IconContainer backgroundColor={backgroundColor}>{!!icon && icon}</IconContainer>
      <Text color="text" mt={3} numberOfLines={1}>
        {title}
      </Text>
    </Container>
  )
}

WalletScreenHeaderButton.defaultProps = {
  backgroundColor: undefined,
  icon: undefined,
  title: undefined,
  onPress: undefined,
}

export default WalletScreenHeaderButton
