import React, { useCallback, useMemo } from 'react'
import { PaddingProps } from 'styled-system'

import { FlatList, RefreshControl } from 'components/ui'

import WalletListItem from './Items'

type Props = PaddingProps & {
  refreshEnabled?: boolean
  refreshing?: boolean
  selectionDisabled?: boolean
  walletAddingEnabled?: boolean
  wallets?: Api.Wallet[]
  onAdd?: () => void
  onOptions?: (wallet: App.Wallet) => void
  onRefresh?: () => void
  onSelect?: (wallet: App.Wallet) => void
}

function WalletList({
  refreshEnabled,
  refreshing,
  selectionDisabled,
  walletAddingEnabled,
  wallets,
  onAdd,
  onOptions,
  onRefresh,
  onSelect,
}: Props) {
  const data = wallets ? [...wallets] : []

  const refreshControl = useMemo(() => {
    if (!refreshEnabled) return undefined

    return <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
  }, [refreshEnabled, refreshing, onRefresh])

  const renderItem = useCallback(
    ({ item }) => (
      <WalletListItem
        disabled={selectionDisabled}
        wallet={item}
        onLongPress={() => {
          onOptions?.(item)
        }}
        onPress={() => {
          onSelect?.(item)
        }}
      />
    ),
    [selectionDisabled, onOptions, onSelect],
  )

  return <FlatList data={data} refreshControl={refreshControl} renderItem={renderItem} />
}

WalletList.defaultProps = {
  refreshEnabled: false,
  refreshing: false,
  selectionDisabled: false,
  walletAddingEnabled: undefined,
  wallets: [],
  onAdd: undefined,
  onOptions: undefined,
  onRefresh: undefined,
  onSelect: undefined,
}

export default WalletList
