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

// import React, { useCallback, useEffect, useMemo, useState } from 'react'
// import { ScrollViewProps } from 'react-native'
// import { DataProvider, LayoutProvider, RecyclerListView } from 'recyclerlistview'

// import includes from 'lodash/includes'
// import isEmpty from 'lodash/isEmpty'

// import { Column } from 'components/ui'

// import ContactItem from './ContactItem'

// const SCROLL_VIEW_PROPS: Partial<ScrollViewProps> = {
//   showsVerticalScrollIndicator: false,
// }

// function ContactList({
//   contacts,
//   footerHeight,
//   selectable,
//   selectedIds,
//   onItemPress,
//   onItemToggleSelection,
// }: Props) {
//   const [width, setWidth] = useState(0)
//   const [dataProvider, setDataProvider] = useState(new DataProvider((r1, r2) => r1 !== r2))

//   const layoutProvider = useMemo(
//     () =>
//       new LayoutProvider(
//         () => 1,
//         (type, dim) => {
//           dim.width = width
//           dim.height = 74
//         },
//       ),
//     [width],
//   )

//   const handleLayout = (event: any) => {
//     setWidth(event.nativeEvent.layout.width)
//   }

//   const renderFooter = useCallback(() => {
//     if (!footerHeight) return null

//     return <Column height={`${footerHeight}px`} />
//   }, [footerHeight])

//   useEffect(() => {
//     setDataProvider((prevState) => prevState.cloneWithRows(contacts))
//   }, [contacts])

//   if (isEmpty(dataProvider.getAllData())) {
//     return <Column stretch onLayout={handleLayout} />
//   }

//   const rowRenderer = (type: any, item: Api.Contact) => (
//     <ContactItem
//       contact={item}
//       selectable={selectable}
//       selected={includes(selectedIds, item.user?.id)}
//       onPress={onItemPress}
//       onToggleSelection={onItemToggleSelection}
//     />
//   )

//   return (
//     <Column stretch onLayout={handleLayout}>
//       {/* TODO: get rid of all Recycler Lists in the project. buggy inflexible mess */}
//       <RecyclerListView
//         dataProvider={dataProvider}
//         extendedState={{ selectedIds, selectable }}
//         layoutProvider={layoutProvider}
//         renderFooter={renderFooter}
//         rowRenderer={rowRenderer}
//         scrollViewProps={SCROLL_VIEW_PROPS}
//       />
//     </Column>
//   )
// }

// export default ContactList
