import React, { useEffect, useState } from 'react'
import { StackScreenProps } from '@react-navigation/stack'
import { pick } from '@styled-system/props'

import { StakeListItem } from 'components/blocks/ListItems'
import { Column } from 'components/ui'

import DeFiScreenEmptyState from './Empty'
import Header from './Header'
import SearchInput from './SearchInput'
import { FlatList, ItemSeparator } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onStakeCoin?: () => void
  onStakePress?: () => void
}

function DeFiScreen({ onStakeCoin, onStakePress, ...rest }: Props) {
  const [stakes, setStakes] = useState<string[]>([])

  const generateArray = (n) => {
    const arr = new Array(n)
    for (let i = 0; i < n; i++) {
      arr[i] = i
    }
    return arr
  }

  useEffect(() => setStakes(generateArray(5)), [])

  const renderItem = () => <StakeListItem onPress={onStakePress} />

  return (
    <Column stretch>
      {stakes.length === 0 ? (
        <DeFiScreenEmptyState />
      ) : (
        <Column {...pick(rest)} stretch>
          <Header onPress={onStakeCoin} />

          <Column mx={5} my={5} stretch>
            <Column mb={5}>
              <SearchInput
                value=""
                onChangeValue={() => {}}
                onFocus={() => {}}
                onStickersPress={() => {}}
              />
            </Column>

            <FlatList
              ItemSeparatorComponent={ItemSeparator}
              data={stakes}
              keyExtractor={(item, index) => index.toString()}
              renderItem={renderItem}
            />
          </Column>
        </Column>
      )}
    </Column>
  )
}

export default DeFiScreen
