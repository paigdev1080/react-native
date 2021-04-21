import React, { useCallback } from 'react'
import { PaddingProps, SpaceProps } from 'styled-system'

import { useGrid } from 'hooks'

import { Column } from 'components/ui'

import Item from './Item'
import { List } from './styles'

type Props = SpaceProps & {
  p: number
  wallets?: App.Wallet[]
}

function WalletList({ wallets, p }: Props) {
  const { columnWidth, onLayout } = useGrid({
    gap: 3,
    edge: p,
    numColumns: 2,
  })

  const keyExtractor = useCallback((o) => o.id, [])

  const renderItem = useCallback(({ item }) => <Item wallet={item} width={columnWidth} />, [
    columnWidth,
  ])

  const renderSeparator = useCallback(
    ({ index }) => <Column key={`walletListSeparator-${index}`} mt={4} />,
    [],
  )

  return (
    <List
      ItemSeparatorComponent={renderSeparator}
      data={wallets}
      keyExtractor={keyExtractor}
      p={p}
      renderItem={renderItem}
      onLayout={onLayout}
    />
  )
}

WalletList.defaultProps = {
  wallets: [],
}

export default WalletList
