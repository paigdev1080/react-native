/* eslint no-param-reassign: 0 */

import React, { useEffect, useMemo, useState } from 'react'
import { DataProvider, LayoutProvider, RecyclerListView } from 'recyclerlistview'

import includes from 'lodash/includes'
import isEmpty from 'lodash/isEmpty'

import { Column } from 'components/ui'

import ContactItem from './ContactItem'

type Props = {
  contacts: Api.Contact[]
  selectedIds: string[]
  onChangeSelection: (contactId: string, selected: boolean) => void
}

function ContactList({ contacts, selectedIds, onChangeSelection }: Props) {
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

  const rowRenderer = (type: any, item: Api.Contact) => (
    <ContactItem
      contact={item}
      selected={includes(selectedIds, item.id)}
      onChange={onChangeSelection}
    />
  )

  return (
    <Column stretch onLayout={handleLayout}>
      <RecyclerListView
        dataProvider={dataProvider}
        extendedState={{ selectedIds }}
        layoutProvider={layoutProvider}
        rowRenderer={rowRenderer}
      />
    </Column>
  )
}

export default ContactList
