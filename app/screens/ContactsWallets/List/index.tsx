import React, { useCallback, useState } from 'react'
import { useQuery } from '@apollo/client'

import contactsQuery from 'graphql/queries/contacts.graphql'

import { RefreshControl } from 'components/ui'

import Item from './Item'
import { FlatList, ItemSeparator } from './styles'

type Props = {
  coin?: Api.Coin
  onItemPress?: (item: Api.Contact) => void
}

function ContactsWalletsScreenList({ coin, onItemPress }: Props) {
  const [refreshing, setRefreshing] = useState(false)

  const { data, refetch } = useQuery(contactsQuery, {
    variables: {
      limit: 1000,
      sort: {
        column: 'login',
        order: 'asc',
      },
    },
  })

  const handleRefresh = useCallback(async () => {
    setRefreshing(true)
    await refetch()
    setRefreshing(false)
  }, [refetch])

  return (
    <FlatList
      ItemSeparatorComponent={ItemSeparator}
      data={data?.contacts?.rows as Api.Contact[]}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
      renderItem={({ item }) => (
        <Item
          coin={coin}
          contact={item as Api.Contact}
          onPress={() => {
            onItemPress?.(item as Api.Contact)
          }}
        />
      )}
    />
  )
}

ContactsWalletsScreenList.defaultProps = {
  coin: undefined,
  onItemPress: undefined,
}

export default ContactsWalletsScreenList
