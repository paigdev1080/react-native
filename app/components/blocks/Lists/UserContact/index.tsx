import React, { ComponentProps, useCallback } from 'react'

import UserContactItem from 'components/blocks/ListItems/UserContact'
import { FlatList } from 'components/ui'

import { ItemSeparator } from './styles'

type Props = Partial<ComponentProps<typeof FlatList>> & {
  users?: Api.Contact[]
  onUserAddToContacts?: (user: Api.User) => void
  onUserPress?: (user: Api.User) => void
}

// TODO: this component does nothing
function UserContactList({ users = [], onUserPress, onUserAddToContacts, ...rest }: Props) {
  const renderUser = useCallback(
    ({ item }: { item: Api.User }) => (
      <UserContactItem
        item={item}
        px={5}
        onAddToContacts={() => onUserAddToContacts?.(item)}
        onPress={() => onUserPress?.(item)}
      />
    ),
    [onUserPress, onUserAddToContacts],
  )

  return (
    <FlatList
      {...rest}
      ItemSeparatorComponent={ItemSeparator}
      data={users}
      renderItem={renderUser}
    />
  )
}

export default UserContactList
