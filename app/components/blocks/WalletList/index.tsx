import React from 'react'
import { PaddingProps } from 'styled-system'

import { useGrid } from 'hooks'

import Item from './Item'
import { ItemSeparator, List } from './styles'

type Props = PaddingProps & {
  p?: number
  selectionDisabled?: boolean
  wallets?: App.Wallet[]
  onSelect?: (wallet: App.Wallet) => void
}

function WalletList({ wallets, selectionDisabled, p, onSelect }: Props) {
  const { columnWidth, onLayout } = useGrid({
    gap: 3,
    edge: p ?? 0,
    numColumns: 2,
  })

  return (
    <List
      ItemSeparatorComponent={ItemSeparator}
      data={wallets}
      p={p}
      renderItem={({ item }) => (
        <Item
          disabled={selectionDisabled}
          wallet={item}
          width={columnWidth}
          onPress={() => {
            onSelect?.(item)
          }}
        />
      )}
      onLayout={onLayout}
    />
  )
}

WalletList.defaultProps = {
  p: 0,
  selectionDisabled: false,
  wallets: [],
  onSelect: undefined,
}

export default WalletList
