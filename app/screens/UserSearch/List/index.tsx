/* eslint no-param-reassign: 0 */

import React, { useEffect, useMemo, useState } from 'react'
import { DataProvider, LayoutProvider, RecyclerListView } from 'recyclerlistview'

import { SafeAreaView } from 'services/safeArea'

import { Column } from 'components/ui'

import UserItem from './UserItem'

type Props = {
  users: Api.User[]
  onUserInvite: (userId: string) => void
}

function UserList({ users, onUserInvite }: Props) {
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

  useEffect(() => {
    setDataProvider((prevState) => prevState.cloneWithRows(users))
  }, [users])

  const handleLayout = (event: any) => {
    setWidth(event.nativeEvent.layout.width)
  }

  if (users.length === 0) {
    return <Column stretch onLayout={handleLayout} />
  }

  const rowRenderer = (type: any, user: Api.User) => (
    <UserItem user={user} onInvite={onUserInvite} />
  )

  const renderFooter = (): JSX.Element | JSX.Element[] => <SafeAreaView bottom />

  return (
    <Column stretch onLayout={handleLayout}>
      <RecyclerListView
        dataProvider={dataProvider}
        layoutProvider={layoutProvider}
        renderFooter={renderFooter}
        rowRenderer={rowRenderer}
      />
    </Column>
  )
}

export default UserList
