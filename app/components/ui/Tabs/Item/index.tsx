import React, { useCallback } from 'react'

import Text from 'components/ui/Text'
import { Column } from 'components/ui/View'

import { Container, Icon } from './styles'

import { Tab } from '../index.types'

type Props = {
  active: boolean
  stretch?: boolean
  tab: Tab
  onChange: (id: Tab['id']) => void
}

function TabsItem({ tab, active, stretch, onChange }: Props) {
  const color = active ? 'genericPrimaryActive' : 'genericPrimary'

  const handlePress = useCallback(() => {
    if (!active) {
      onChange(tab.id)
    }
  }, [tab, active, onChange])

  return (
    <Container px={6} stretch={stretch} onPress={handlePress}>
      {tab.iconGlyph && (
        <Column mr={4} width={18} alignCenter justifyCenter>
          <Icon {...tab.iconProps} glyph={tab.iconGlyph} tintColor={color} />
        </Column>
      )}

      <Text color={color} numberOfLines={1} light>
        {tab.label}
      </Text>
    </Container>
  )
}

TabsItem.defaultProps = {
  stretch: undefined,
}

export default TabsItem
