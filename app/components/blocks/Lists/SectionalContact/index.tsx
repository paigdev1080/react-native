import React, { useCallback, useMemo } from 'react'
import { FlatListProps } from 'react-native'

import { forEach, transform } from 'lodash'
import groupBy from 'lodash/groupBy'
import map from 'lodash/map'

import Utils from 'utils'

import SelectableContactItem from 'components/blocks/ListItems/SelectableContact'
import { FlatList } from 'components/ui'

import SectionItem from './SectionItem'
import { ItemSeparator } from './styles'

type Props = Omit<FlatListProps<any>, 'renderItem' | 'data'> & {
  contacts?: Api.Contact[]
  onContactPress?: (contact: Api.Contact) => void
}

enum ItemKind {
  Section = 'Section',
  Contact = 'Contact',
}

interface Section {
  title: string
  data: Api.Contact[]
}

type Item = { kind: ItemKind.Section; data: string } | { kind: ItemKind.Contact; data: Api.Contact }

function SectionalContactList({ contacts = [], onContactPress, ...rest }: Props) {
  const keyExtractor = useCallback(
    (item: Item, index) => (item.kind === ItemKind.Section ? `section-${index}` : item.data.id),
    [],
  )

  const sections: Section[] = useMemo(
    () =>
      map(
        groupBy(contacts, (item) => Utils.String.makeAcronym(Utils.User.getNickname(item.user), 1)),
        (data: Api.Contact[], title: string) => ({ title, data }),
      ),
    [contacts],
  )
  const data = useMemo(
    () =>
      transform<Section, Item[]>(
        sections,
        (acc, section) => {
          acc.push({ kind: ItemKind.Section, data: section.title })

          forEach(section.data, (contact) => {
            acc.push({ kind: ItemKind.Contact, data: contact })
          })
        },
        [],
      ),
    [sections],
  )

  const renderContact = useCallback(
    ({ item }: { item: Item }) => {
      if (item.kind === ItemKind.Section) {
        return <SectionItem title={item.data} />
      }

      return (
        <SelectableContactItem
          item={item.data}
          pl={9}
          pr={5}
          onPress={() => onContactPress?.(item.data)}
        />
      )
    },
    [onContactPress],
  )

  const renderItemSeparator = useCallback(
    ({ leadingItem }: { leadingItem: Item }) =>
      leadingItem.kind === ItemKind.Section ? null : <ItemSeparator ml={9} />,
    [],
  )

  return (
    <FlatList
      {...rest}
      ItemSeparatorComponent={renderItemSeparator}
      data={data}
      keyExtractor={keyExtractor}
      renderItem={renderContact}
    />
  )
}

export default SectionalContactList
