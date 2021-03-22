import { LabelPosition } from '@react-navigation/bottom-tabs/lib/typescript/src/types'
import { Route } from '@react-navigation/native'
import React from 'react'

import { Container, Icon, Label } from './styles'

type Props = {
  iconGlyph: number
  iconProps: Record<string, unknown>
  focused: boolean
  label:
    | string
    | ((props: { focused: boolean; color: string; position: LabelPosition }) => React.ReactNode)
  route: Route<string>
  onPress: (route: any) => void
  onLongPress: (route: any) => void
}

function TabItem({ focused, iconGlyph, iconProps, label, route, onPress, onLongPress }: Props) {
  const handlePress = () => {
    if (!focused) onPress(route)
  }

  const handleLongPress = () => {
    onLongPress(route)
  }

  return (
    <Container onLongPress={handleLongPress} onPress={handlePress}>
      <Icon {...iconProps} focused={focused} glyph={iconGlyph} />

      <Label focused={focused} mt={3}>
        {label}
      </Label>
    </Container>
  )
}

export default TabItem
