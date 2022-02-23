import React, { ComponentProps } from 'react'
import { pick } from '@styled-system/props'

import { GradientButton, Icon } from 'components/ui'

import { Container, ContainerProps } from './styles'

type Props = ContainerProps & {
  disabled?: boolean
  icon: ComponentProps<typeof Icon>['glyph']
  iconSize: number
  onPress?: () => void
}

function FloatingButton({ disabled, icon, iconSize, onPress, ...rest }: Props) {
  return (
    <Container {...pick(rest)}>
      <GradientButton
        disabled={disabled}
        icon={({ tintColor }) => <Icon glyph={icon} size={iconSize} tintColor={tintColor} />}
        onPress={onPress}
      />
    </Container>
  )
}

export default FloatingButton
