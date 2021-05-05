import React, { useCallback, useState } from 'react'
import { useQuery } from '@apollo/client'

import transactionsQuery from 'graphql/queries/transactions.graphql'

import { TransactionListItem } from 'components/blocks/ListItems'
import { RefreshControl, Text } from 'components/ui'

import { FlatList, ItemSeparator } from './styles'

type Props = {
  onSelect?: (transaction: Api.Transaction) => void
}

function WalletScreenTransactions({ onSelect }: Props) {
  const [refreshing, setRefreshing] = useState(false)

  const { data, loading, refetch } = useQuery(transactionsQuery, {
    variables: { limit: 1000 },
    fetchPolicy: 'cache-and-network',
  })

  const handleRefresh = useCallback(async () => {
    setRefreshing(true)
    await refetch()
    setRefreshing(false)
  }, [refetch])

  return (
    <FlatList
      ItemSeparatorComponent={ItemSeparator}
      ListEmptyComponent={
        loading ? <Text alignCenter>Loading...</Text> : <Text alignCenter>No requests</Text>
      }
      data={data?.transactions?.rows}
      pt={2}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
      renderItem={({ item }) => (
        <TransactionListItem
          transaction={item as Api.Transaction}
          onPress={() => {
            onSelect?.(item as Api.Transaction)
          }}
        />
      )}
    />
  )
}

WalletScreenTransactions.defaultProps = {
  onSelect: undefined,
}

export default WalletScreenTransactions
