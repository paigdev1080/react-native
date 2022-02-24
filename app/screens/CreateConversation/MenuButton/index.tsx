import React, { ComponentProps } from 'react'

import { Icon, Text } from 'components/ui'

import { Container } from './styles'

type Props = {
  text?: string
  icon?: ComponentProps<typeof Icon>['glyph']
  iconSize?: number
  onPress?: () => void
}

function MenuButton({ text, icon, iconSize, onPress }: Props) {
  return (
    <Container onPress={onPress}>
      {!!icon && <Icon glyph={icon} mr={4} size={iconSize} />}
      <Text fontSize={2} semiBold>
        {text}
      </Text>
    </Container>
  )
}

export default MenuButton
