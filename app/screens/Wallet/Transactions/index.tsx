import React, { useCallback, useState } from 'react'
import { Text } from 'react-native'
import { useQuery } from '@apollo/client'

import isEmpty from 'lodash/isEmpty'

import transactionsQuery from 'graphql/queries/transactions.graphql'

import { TransactionListItem } from 'components/blocks/ListItems'
import { Column, RefreshControl } from 'components/ui'

import { FlatList, ItemSeparator } from './styles'

export default function WalletScreenHeaderTransactions() {
  const [refreshing, setRefreshing] = useState(false)

  const { data, refetch } = useQuery(transactionsQuery, {
    variables: { limit: 1000 },
    fetchPolicy: 'cache-and-network',
  })

  const handleRefresh = useCallback(async () => {
    setRefreshing(true)
    await refetch()
    setRefreshing(false)
  }, [refetch])

  return (
    <Column p={5} stretch>
      {isEmpty(data?.transactions?.rows) ? (
        <Text>No transactions</Text>
      ) : (
        <FlatList
          ItemSeparatorComponent={ItemSeparator}
          data={data?.transactions?.rows}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
          renderItem={({ item }) => <TransactionListItem transaction={item as Api.Transaction} />}
        />
      )}
    </Column>
  )
}
