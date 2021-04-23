import React from 'react'
import { DataProvider, LayoutProvider, RecyclerListView } from 'recyclerlistview'

import Item from './Item'
import UnregisteredItem from './UnregisteredItem'

function ContactList() {
  return (
    <RecyclerListView
      dataProvider={this.state.dataProvider}
      layoutProvider={this._layoutProvider}
      rowRenderer={this._rowRenderer}
      useWindowScroll
    />
  )
}

export default ContactList
