import React, { ComponentProps, useCallback } from 'react'
import { pick } from '@styled-system/props'

import includes from 'lodash/includes'

import SelectableContactItem from 'components/blocks/ListItems/SelectableContact'
import { FlatList } from 'components/ui'

import { ItemSeparator } from './styles'

type Props = Partial<ComponentProps<typeof FlatList>> & {
  contacts?: Api.Contact[]
  selectable?: boolean
  selectedIds?: string[]
  onContactToggleSelection?: (contact: Api.Contact, selected: boolean) => void
  onContactPress?: (contact: Api.Contact) => void
}

function SelectableContactList({
  contacts = [],
  selectable = false,
  selectedIds = [],
  onContactPress,
  onContactToggleSelection,
  ...rest
}: Props) {
  const renderContact = useCallback(
    ({ item }) => {
      const selected = includes(selectedIds, item.user?.id)

      return (
        <SelectableContactItem
          item={item}
          px={5}
          selectable={selectable}
          selected={selected}
          onPress={() => onContactPress?.(item)}
          onToggleSelection={() => onContactToggleSelection?.(item, !selected)}
        />
      )
    },
    [selectable, selectedIds, onContactPress, onContactToggleSelection],
  )

  return (
    <FlatList
      {...pick(rest)}
      ItemSeparatorComponent={ItemSeparator}
      data={contacts}
      renderItem={renderContact}
    />
  )
}

export default SelectableContactList
