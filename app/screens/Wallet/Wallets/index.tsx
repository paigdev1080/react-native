import React, { useCallback, useState } from 'react'
import { useQuery } from '@apollo/client'

import walletsQuery from 'graphql/queries/wallets.graphql'

import { WalletList } from 'components/blocks'
import { Column } from 'components/ui'

type Props = {
  onWalletAdd?: () => void
  onWalletSelect?: (wallet: App.Wallet) => void
}

function WalletScreenHeaderWallets({ onWalletAdd, onWalletSelect }: Props) {
  const [refreshing, setRefreshing] = useState(false)

  const { data, loading, refetch } = useQuery(walletsQuery, {
    fetchPolicy: 'cache-and-network',
  })

  const handleRefetch = useCallback(async () => {
    setRefreshing(true)
    await refetch()
    setRefreshing(false)
  }, [refetch])

  if (loading) {
    return null
  }

  return (
    <Column p={5} stretch>
      <WalletList
        refreshing={refreshing}
        wallets={data?.wallets}
        refreshEnabled
        walletAddingEnabled
        onAdd={onWalletAdd}
        onRefresh={handleRefetch}
        onSelect={onWalletSelect}
      />
    </Column>
  )
}

WalletScreenHeaderWallets.defaultProps = {
  onWalletSelect: undefined,
}

export default WalletScreenHeaderWallets
