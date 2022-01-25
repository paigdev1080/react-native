/* eslint no-param-reassign: 0 */

import React, { useEffect, useMemo, useState } from 'react'
import { DataProvider, LayoutProvider, RecyclerListView } from 'recyclerlistview'
import styled from 'styled-components/native'
import {
  margin,
  MarginProps,
  padding,
  PaddingProps,
  styleFn,
  width,
  WidthProps,
} from 'styled-system'

import includes from 'lodash/includes'
import isEmpty from 'lodash/isEmpty'

import { Column } from 'components/ui'

import ContactItem from './ContactItem'

type Props = {
  contacts: Api.Contact[]
  selectable: boolean
  selectedIds: string[]
  onItemToggleSelection: (contactId: string, selected: boolean) => void
  onItemPress: (contactId: string) => void
}

function ContactList({
  contacts,
  selectable,
  selectedIds,
  onItemPress,
  onItemToggleSelection,
}: Props) {
  const [width, setWidth] = useState(0)
  const [dataProvider, setDataProvider] = useState(new DataProvider((r1, r2) => r1 !== r2))

  const layoutProvider = useMemo(
    () =>
      new LayoutProvider(
        () => 1,
        (type, dim) => {
          dim.width = width
          dim.height = 74
        },
      ),
    [width],
  )

  const handleLayout = (event: any) => {
    setWidth(event.nativeEvent.layout.width)
  }

  useEffect(() => {
    setDataProvider((prevState) => prevState.cloneWithRows(contacts))
  }, [contacts])

  if (isEmpty(dataProvider.getAllData())) {
    return <Column stretch onLayout={handleLayout} />
  }

  const rowRenderer = (type: any, item: Api.Contact) => {
    console.log(includes(selectedIds, item.user?.id))
    console.log(item.user?.id)
    console.log('selectedIds', selectedIds)
    return (
      <ContactItem
        contact={item}
        selectable={selectable}
        selected={includes(selectedIds, item.user?.id)}
        onPress={onItemPress}
        onToggleSelection={onItemToggleSelection}
      />
    )
  }

  return (
    <Column stretch onLayout={handleLayout}>
      <RecyclerListView
        dataProvider={dataProvider}
        extendedState={{ selectedIds, selectable }}
        layoutProvider={layoutProvider}
        rowRenderer={rowRenderer}
      />
    </Column>
  )
}

export default ContactList
