import React, { useCallback, useState } from 'react'
import { Text } from 'react-native'
import { useQuery } from '@apollo/client'

import isEmpty from 'lodash/isEmpty'

import requestsQuery from 'graphql/queries/requests.graphql'

import { Direction, RequestState } from 'constants/enums'

import { RequestListItem } from 'components/blocks/ListItems'
import { Column, RefreshControl } from 'components/ui'

import { FlatList, ItemSeparator } from './styles'

export default function WalletScreenHeaderRequests() {
  const [refreshing, setRefreshing] = useState(false)

  const { data, refetch } = useQuery(requestsQuery, {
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
      {isEmpty(data?.requests?.rows) ? (
        <Text>No requests</Text>
      ) : (
        <FlatList
          ItemSeparatorComponent={ItemSeparator}
          data={data?.requests?.rows}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
          renderItem={({ item }) => <RequestListItem request={item as Api.Request} />}
        />
      )}
    </Column>
  )
}
