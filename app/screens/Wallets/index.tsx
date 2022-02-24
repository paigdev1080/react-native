import React from 'react'
import { useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import walletsQuery from 'graphql/queries/wallets.graphql'

import { WalletList } from 'components/blocks'
import { Column } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onWalletSelect?: (wallet: App.Wallet) => void
}

function WalletsScreen({ onWalletSelect }: Props) {
  const { data, loading } = useQuery(walletsQuery, {
    fetchPolicy: 'cache-and-network',
  })

  if (loading) {
    return null
  }

  return (
    <Column p={5} stretch>
      <WalletList wallets={data?.wallets} onSelect={onWalletSelect} />
    </Column>
  )
}

WalletsScreen.defaultProps = {
  onWalletSelect: undefined,
}

export default WalletsScreen
