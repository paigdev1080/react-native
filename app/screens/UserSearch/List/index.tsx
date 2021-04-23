/* eslint no-param-reassign: 0 */

import React, { useEffect, useState } from 'react'
import { DataProvider, LayoutProvider, RecyclerListView } from 'recyclerlistview'

import UserItem from './UserItem'

type Props = {
  users: Api.User[]
  onUserInvite: (userId: string) => void
}

function UserList({ users, onUserInvite }: Props) {
  const [dataProvider, setDataProvider] = useState(new DataProvider((r1, r2) => r1 !== r2))
  const [layoutProvider] = useState(
    new LayoutProvider(
      () => 1,
      (type, dim) => {
        dim.width = 428
        dim.height = 74
      },
    ),
  )

  useEffect(() => {
    setDataProvider((prevState) => prevState.cloneWithRows(users))
  }, [users])

  if (users.length === 0) {
    return null
  }

  const rowRenderer = (type: any, user: Api.User) => (
    <UserItem user={user} onInvite={onUserInvite} />
  )

  return (
    <RecyclerListView
      dataProvider={dataProvider}
      layoutProvider={layoutProvider}
      rowRenderer={rowRenderer}
    />
  )
}

export default UserList
