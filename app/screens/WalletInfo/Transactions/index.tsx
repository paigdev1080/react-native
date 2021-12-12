import React, { useCallback } from 'react'
import { useQuery } from '@apollo/client'

import transactionsQuery from 'graphql/queries/transactions.graphql'

import { TransactionListItem } from 'components/blocks/ListItems'
import { Column, Text } from 'components/ui'

import { FlatList, ItemSeparator } from './styles'

type Props = {
  wallet?: Api.Wallet
  onItemSelect?: (transaction: Api.Transaction) => void
}

function WalletInfoScreenTransactions({ wallet, onItemSelect }: Props) {
  const { data } = useQuery(transactionsQuery, {
    variables: { coin: wallet?.coin, sort: [{ column: 'createdAt', order: 'desc' }], limit: 10000 },
    skip: !wallet,
  })

  const renderListEmptyComponent = useCallback(
    () => (
      <Column height={200} alignCenter justifyCenter>
        <Text fontSize={2} semiBold>
          No transactions
        </Text>
        <Text color="textSecondary" mt={2}>
          We&apos;ll display your transactions list here
        </Text>
      </Column>
    ),
    [],
  )

  const renderItem = useCallback(
    ({ item }) => (
      <TransactionListItem
        transaction={item as Api.Transaction}
        onPress={() => {
          onItemSelect?.(item as Api.Transaction)
        }}
      />
    ),
    [onItemSelect],
  )

  return (
    <FlatList
      ItemSeparatorComponent={ItemSeparator}
      ListEmptyComponent={renderListEmptyComponent}
      data={data?.transactions?.rows}
      renderItem={renderItem}
    />
  )
}

WalletInfoScreenTransactions.defaultProps = {
  wallet: undefined,
  onItemSelect: undefined,
}

export default WalletInfoScreenTransactions
