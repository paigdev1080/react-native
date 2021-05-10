import React from 'react'
import { useQuery } from '@apollo/client'

import transactionsQuery from 'graphql/queries/transactions.graphql'

import { TransactionListItem } from 'components/blocks/ListItems'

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

  return (
    <FlatList
      ItemSeparatorComponent={ItemSeparator}
      data={data?.transactions?.rows}
      renderItem={({ item }) => (
        <TransactionListItem
          transaction={item as Api.Transaction}
          onPress={() => {
            onItemSelect?.(item as Api.Transaction)
          }}
        />
      )}
    />
  )
}

WalletInfoScreenTransactions.defaultProps = {
  wallet: undefined,
  onItemSelect: undefined,
}

export default WalletInfoScreenTransactions
