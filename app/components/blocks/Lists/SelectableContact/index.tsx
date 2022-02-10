import React, { useCallback } from 'react'

import includes from 'lodash/includes'

import SelectableContactItem from 'components/blocks/ListItems/SelectableContact'
import { FlatList } from 'components/ui'

import { ItemSeparator } from './styles'

type Props = {
  contacts: Api.Contact[]
  // footerHeight?: number
  selectable: boolean
  selectedIds: string[]
  onContactToggleSelection?: (contactId: string, selected: boolean) => void
  onContactPress?: (contactId: string) => void
}

function SelectableContactList({
  contacts,
  selectable,
  selectedIds,
  onContactPress,
  onContactToggleSelection,
}: Props) {
  const renderContact = useCallback(
    ({ item }) => {
      const id = item.user?.id
      const selected = includes(selectedIds, id)

      return (
        <SelectableContactItem
          item={item}
          px={5}
          selectable={selectable}
          selected={selected}
          onPress={() => onContactPress?.(id)}
          onToggleSelection={() => onContactToggleSelection?.(id, !selected)}
        />
      )
    },
    [selectable, selectedIds, onContactPress, onContactToggleSelection],
  )

  return (
    <FlatList ItemSeparatorComponent={ItemSeparator} data={contacts} renderItem={renderContact} />
  )
}

export default SelectableContactList
