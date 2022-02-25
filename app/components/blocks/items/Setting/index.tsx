import React from 'react'
import { pick } from '@styled-system/props'

import { Text } from 'components/ui'

import { Container, ContainerProps, IconContainer } from './styles'

type Props = ContainerProps & {
  accessory?: Element
  disabled?: boolean
  icon?: Element
  title: string
  onPress?: () => void
}

function SettingItem({ accessory, disabled, icon, title, onPress, ...restProps }: Props) {
  return (
    <Container {...pick(restProps)} disabled={disabled} onPress={onPress}>
      {!!icon && <IconContainer mr={4}>{icon}</IconContainer>}
      <Text numberOfLines={1} medium stretch>
        {title}
      </Text>
      {!!accessory && accessory}
    </Container>
  )
}

export default SettingItem
