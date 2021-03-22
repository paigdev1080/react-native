import React from 'react'
import { TouchableOpacity } from 'react-native-gesture-handler'

import { Column, Row, Text } from 'components/ui'

import { Icon } from './styles'

type Props = {
  destructive?: boolean
  iconGlyph: number
  iconProps: Record<string, unknown>
  title: string
  onPress?: () => void
}

function SideMenuItem({ title, destructive, iconGlyph, iconProps, onPress }: Props) {
  const color = destructive ? 'statusNegative' : 'textPrimary'

  return (
    <TouchableOpacity onPress={onPress}>
      <Row height={44} px={5} alignCenter>
        <Column mr={5} width={18} alignCenter justifyCenter>
          <Icon {...iconProps} glyph={iconGlyph} tintColor={color} />
        </Column>

        <Text color={color}>{title}</Text>
      </Row>
    </TouchableOpacity>
  )
}

SideMenuItem.defaultProps = {
  destructive: undefined,
  onPress: undefined,
}

export default SideMenuItem
