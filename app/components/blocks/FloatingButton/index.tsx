import React from 'react'
import { Source } from 'react-native-fast-image'

import { GradientButton, Icon } from 'components/ui'

import { Container } from './styles'

type Props = {
  disabled?: boolean
  icon: number | Source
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
