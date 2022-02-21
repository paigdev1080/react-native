import React, { ComponentProps } from 'react'

import { GradientButton, Icon } from 'components/ui'

import { Container } from './styles'

type Props = {
  disabled?: boolean
  icon: ComponentProps<typeof Icon>['glyph']
  iconSize: number
  onPress?: () => void
  bottom?: number
}

function FloatingButton({ bottom, disabled, icon, iconSize, onPress }: Props) {
  return (
    <Container bottom={bottom} right={5}>
      <GradientButton
        disabled={disabled}
        icon={({ tintColor }) => <Icon glyph={icon} size={iconSize} tintColor={tintColor} />}
        onPress={onPress}
      />
    </Container>
  )
}

export default FloatingButton
