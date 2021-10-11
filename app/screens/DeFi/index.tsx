import React, { useCallback } from 'react'
import { useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'
import { pick } from '@styled-system/props'

import stakesQuery from 'graphql/queries/stakes.graphql'

import { SafeAreaView } from 'services/safeArea'

import { StakeListItem } from 'components/blocks/ListItems'
import { Column } from 'components/ui'

import DeFiScreenEmptyState from './Empty'
import Header from './Header'
import SearchInput from './SearchInput'
import { FlatList, ItemSeparator } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onStake?: () => void
  onStakeSelect?: () => void
}

function DeFiScreen({ onStake, onStakeSelect, ...rest }: Props) {
  const { data, loading } = useQuery(stakesQuery, { fetchPolicy: 'cache-and-network' })
  const stakes = data?.stakes

  const renderItem = useCallback(() => <StakeListItem onPress={onStakeSelect} />, [onStakeSelect])

  if (loading) {
    return null
  }

  if (!stakes?.length) {
    return (
      <SafeAreaView top>
        <Column stretch>
          <DeFiScreenEmptyState onPress={onStake} />
        </Column>
      </SafeAreaView>
    )
  }

  return (
    <Column stretch>
      <Column {...pick(rest)} stretch>
        <Header onPress={onStake} />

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
    </Column>
  )
}

export default DeFiScreen
