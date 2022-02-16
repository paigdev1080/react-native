import React, { memo } from 'react'
import { Source } from 'react-native-fast-image'

import { GradientButton, Icon } from 'components/ui'

import { FABContainer } from './styles'

type Props = {
  disabled?: boolean
  icon: number | Source
  onPress?: () => void
  bottom?: number
}

function FloatingButton({ bottom, disabled, icon, onPress }: Props) {
  return (
    <FABContainer bottom={bottom ?? 9} right={5}>
      <GradientButton
        disabled={disabled}
        icon={({ tintColor }) => <Icon glyph={icon} size={17} tintColor={tintColor} />}
        onPress={onPress}
      />
    </FABContainer>
  )
}

export default memo(FloatingButton)
