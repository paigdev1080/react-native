import React, { useCallback, useMemo } from 'react'
import { PaddingProps } from 'styled-system'

import { useGrid } from 'hooks'

import { RefreshControl } from 'components/ui'

import { AddWalletListItem, WalletListItem } from './Items'
import { ItemSeparator, List } from './styles'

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

const ADD_WALLET_ITEM_ID = 'addWallet'

function WalletList({
  refreshEnabled,
  refreshing,
  selectionDisabled,
  p,
  walletAddingEnabled,
  wallets,
  onAdd,
  onOptions,
  onRefresh,
  onSelect,
}: Props) {
  const { columnWidth, onLayout } = useGrid({
    gap: 3,
    edge: p ? Number(p) : 0,
    numColumns: 2,
  })

  const data = useMemo(() => {
    const result: any[] = wallets ? [...wallets] : []
    if (walletAddingEnabled) {
      result.push({ id: ADD_WALLET_ITEM_ID })
    }

    return result
  }, [walletAddingEnabled, wallets])

  const refreshControl = useMemo(() => {
    if (!refreshEnabled) return undefined

    return <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
  }, [refreshEnabled, refreshing, onRefresh])

  const renderItem = useCallback(
    ({ item }) => {
      if (item.id === ADD_WALLET_ITEM_ID) {
        return <AddWalletListItem width={columnWidth} onPress={onAdd} />
      }

      return (
        <WalletListItem
          disabled={selectionDisabled}
          wallet={item}
          width={columnWidth}
          onLongPress={() => {
            onOptions?.(item)
          }}
          onPress={() => {
            onSelect?.(item)
          }}
        />
      )
    },
    [columnWidth, selectionDisabled, onAdd, onOptions, onSelect],
  )

  return (
    <List
      ItemSeparatorComponent={ItemSeparator}
      data={data}
      p={p}
      refreshControl={refreshControl}
      renderItem={renderItem}
      onLayout={onLayout}
    />
  )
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
