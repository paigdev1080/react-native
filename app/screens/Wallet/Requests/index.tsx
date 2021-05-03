import React, { useCallback, useState } from 'react'
import { useQuery } from '@apollo/client'

import requestsQuery from 'graphql/queries/requests.graphql'

import { Direction, RequestState } from 'constants/enums'

import { RequestListItem } from 'components/blocks/ListItems'
import { Column, RefreshControl, Text } from 'components/ui'

import { FlatList, ItemSeparator } from './styles'

export default function WalletScreenHeaderRequests() {
  const [refreshing, setRefreshing] = useState(false)

  const { data, loading, refetch } = useQuery(requestsQuery, {
    variables: { limit: 1000, direction: Direction.incoming, state: RequestState.pending },
    fetchPolicy: 'cache-and-network',
  })

  const handleRefresh = useCallback(async () => {
    setRefreshing(true)
    await refetch()
    setRefreshing(false)
  }, [refetch])

  return (
    <Column p={5} stretch>
      <FlatList
        ItemSeparatorComponent={ItemSeparator}
        ListEmptyComponent={
          loading ? <Text alignCenter>Loading...</Text> : <Text alignCenter>No requests</Text>
        }
        data={data?.requests?.rows}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
        renderItem={({ item }) => <RequestListItem request={item as Api.Request} />}
      />
    </Column>
  )
}
