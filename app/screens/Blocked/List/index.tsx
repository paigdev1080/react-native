/* eslint no-param-reassign: 0 */

import React, { useEffect, useMemo, useState } from 'react'
import { DataProvider, LayoutProvider, RecyclerListView } from 'recyclerlistview'

import isEmpty from 'lodash/isEmpty'

import { ContactItem } from 'components/blocks'
import { Column } from 'components/ui'

type Props = {
  contacts: Api.Contact[]
  onContactPress: (contact: Api.Contact) => void
}

function ContactList({ contacts, onContactPress }: Props) {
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

  const rowRenderer = (type: any, item: Api.Contact, index) => (
    <ContactItem
      contact={item}
      contentProps={{ px: 6 }}
      first={index === 0}
      onPress={onContactPress}
    />
  )

  useEffect(() => {
    setDataProvider((prevState) => prevState.cloneWithRows(contacts))
  }, [contacts])

  const handleLayout = (event: any) => {
    setWidth(event.nativeEvent.layout.width)
  }

  if (isEmpty(dataProvider.getAllData())) {
    return <Column stretch onLayout={handleLayout} />
  }

  return (
    <Column stretch onLayout={handleLayout}>
      <RecyclerListView
        dataProvider={dataProvider}
        layoutProvider={layoutProvider}
        rowRenderer={rowRenderer}
      />
    </Column>
  )
}

export default ContactList
