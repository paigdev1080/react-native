import React, { useCallback, useState } from 'react'
import { useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'
import { pick } from '@styled-system/props'

import { plusIcon } from 'assets/images'

import stakesQuery from 'graphql/queries/stakes.graphql'

import { SafeAreaView } from 'services/safeArea'

import { FloatingButton } from 'components/blocks'
import { StakeListItem } from 'components/blocks/ListItems'
import { Column, Icon, RefreshControl } from 'components/ui'

import DeFiScreenEmptyState from './Empty'
// import SearchInput from './SearchInput'
import { FlatList, ItemSeparator } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onStake?: () => void
  onStakeSelect?: (stake: any) => void
}

function DeFiScreen({ onStake, onStakeSelect, ...rest }: Props) {
  const [refreshing, setRefreshing] = useState(false)

  const { data, loading, refetch } = useQuery(stakesQuery, { fetchPolicy: 'cache-and-network' })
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

  const handleRefresh = useCallback(async () => {
    setRefreshing(true)
    await refetch()
    setRefreshing(false)
  }, [refetch])

  if (!data && loading) {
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
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
        renderItem={renderItem}
      />
      <FloatingButton
        bottom={6}
        icon={({ tintColor }) => <Icon glyph={plusIcon} size={17} tintColor={tintColor} />}
        right={5}
        onPress={onStake}
      />
    </Column>
  )
}

export default DeFiScreen
