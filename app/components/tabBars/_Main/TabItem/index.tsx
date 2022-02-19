import React, { ReactNode } from 'react'
import { LabelPosition } from '@react-navigation/bottom-tabs/lib/typescript/src/types'
import { pick } from '@styled-system/props'
import { SpaceProps } from 'styled-system'

import { Container, FocusMarker, Icon, IconWrapper, Label } from './styles'

type Props = SpaceProps & {
  iconGlyph: number
  iconProps: Record<string, unknown>
  focused: boolean
  label:
    | string
    | ((props: { focused: boolean; color: string; position: LabelPosition }) => ReactNode)
    | undefined
  onPress: () => void
  onLongPress: () => void
}

function TabItem({ focused, iconGlyph, iconProps, label, onPress, onLongPress, ...rest }: Props) {
  const handlePress = () => {
    if (!focused) onPress()
  }

  return (
    <Container {...pick(rest)} onLongPress={onLongPress} onPress={handlePress}>
      <FocusMarker visible={focused} />

      <IconWrapper focused={focused}>
        <Icon {...iconProps} focused={focused} glyph={iconGlyph} />
      </IconWrapper>

      <Label focused={focused} mt={44}>
        {label}
      </Label>
    </Container>
  )
}

export default TabItem
