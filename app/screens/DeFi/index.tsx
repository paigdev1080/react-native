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
// import SearchInput from './SearchInput'
import { FlatList, ItemSeparator } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onStake?: () => void
  onStakeSelect?: (stake: any) => void
}

function DeFiScreen({ onStake, onStakeSelect, ...rest }: Props) {
  const { data, loading } = useQuery(stakesQuery, { fetchPolicy: 'cache-and-network' })
  const stakes = data?.stakes

  const renderItem = useCallback(
    ({ item }) => (
      <StakeListItem
        stake={item}
        onPress={() => {
          onStakeSelect?.(item)
        }}
      />
    ),
    [onStakeSelect],
  )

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
    <Column {...pick(rest)} stretch>
      <Header onPress={onStake} />

      {/* NOTE: search input temporary removed */}
      {/* <Column mb={5}> */}
      {/*  <SearchInput */}
      {/*    value="" */}
      {/*    onChangeValue={() => {}} */}
      {/*    onFocus={() => {}} */}
      {/*    onStickersPress={() => {}} */}
      {/*  /> */}
      {/* </Column> */}

      <FlatList
        ItemSeparatorComponent={ItemSeparator}
        data={stakes}
        keyExtractor={(item, index) => index.toString()}
        p={5}
        renderItem={renderItem}
      />
    </Column>
  )
}

export default DeFiScreen
