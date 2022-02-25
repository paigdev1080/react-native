import React, { ReactNode } from 'react'
import { TouchableWithoutFeedback } from 'react-native'
import { LabelPosition } from '@react-navigation/bottom-tabs/lib/typescript/src/types'
import { useTheme } from 'styled-components/native'

import { Column } from 'components/ui'

import { calcIconColor, Label } from './styles'

type Props = {
  focused: boolean
  icon?: (props: { focused: boolean; color: string; size: number }) => ReactNode
  label:
    | string
    | ((props: { focused: boolean; color: string; position: LabelPosition }) => ReactNode)
    | undefined
  onPress?: () => void
  onLongPress?: () => void
}

function TabItem({ label, icon, focused, onPress, onLongPress }: Props) {
  const theme = useTheme()

  return (
    <TouchableWithoutFeedback onLongPress={onLongPress} onPress={onPress}>
      <Column alignCenter justifyCenter stretch>
        <Column size="20px" alignCenter>
          {icon?.({ color: calcIconColor({ theme, focused }), focused, size: 20 })}
        </Column>

        <Label focused={focused} mt={3} px={3}>
          {label}
        </Label>
      </Column>
    </TouchableWithoutFeedback>
  )
}

export default TabItem
