import React, { useCallback, useEffect, useState } from 'react'
import { pick } from '@styled-system/props'

import debounce from 'lodash/debounce'

import GiphyService, { Item as GiphyItem } from 'services/giphy'

import { SectionControl } from 'components/blocks'
import { Column, Row, Text } from 'components/ui'

import Item from './Item'
import {
  Container,
  ContainerProps,
  FlatList,
  INTER_ITEM_OFFSET,
  ItemSeparator,
  SearchInput,
} from './styles'

type Props = ContainerProps & {
  onSelect?: (item: GiphyItem) => void
}

const NUM_COLUMNS = 3
const ITEMS_LIMIT = NUM_COLUMNS * 7
const SEARCH_DEBOUNCE = 550

// TODO: localize
function GifSearch({ onSelect, ...rest }: Props) {
  const [itemSize, setItemSize] = useState(0)
  const [trendingItems, setTrendingItems] = useState<GiphyItem[] | undefined>(undefined)
  const [query, setQuery] = useState<string | undefined>(undefined)
  const [foundItems, setFoundItems] = useState<GiphyItem[] | undefined>(undefined)

  useEffect(() => {
    GiphyService.trending({ limit: ITEMS_LIMIT }).then(setTrendingItems)
  }, [])

  const delayedQuery = useCallback(
    debounce(async () => {
      if (!query) return

      GiphyService.search(query, { limit: ITEMS_LIMIT }).then(setFoundItems)
    }, SEARCH_DEBOUNCE),
    [query],
  )

  const handleListLayout = useCallback(({ nativeEvent }) => {
    setItemSize((nativeEvent.layout.width - (NUM_COLUMNS - 1) * INTER_ITEM_OFFSET) / NUM_COLUMNS)
  }, [])

  const renderItem = useCallback(
    ({ index, item }) => (
      <Item
        item={item}
        ml={index % NUM_COLUMNS === 0 ? 0 : `${INTER_ITEM_OFFSET}px`}
        size={itemSize}
        onPress={() => {
          onSelect?.(item)
        }}
      />
    ),
    [itemSize, onSelect],
  )

  useEffect(() => {
    delayedQuery()
    return delayedQuery.cancel
  }, [query, delayedQuery])

  return (
    <Container {...pick(rest)}>
      {/* NOTE: only one section for now */}
      <SectionControl items={[{ label: 'GIFs', value: 'gifs' }]} />
      {/* -- */}
      <Row mt={5}>
        <SearchInput placeholder="Search" value={query} onChangeText={setQuery} />
        <Column ml={4} justifyCenter>
          <Text color="textSecondary" fontSize={0} numberOfLines={2}>
            Powered by
          </Text>
          <Text color="textSecondary" fontSize={0} bold>
            GIPHY
          </Text>
        </Column>
      </Row>
      <FlatList
        ItemSeparatorComponent={ItemSeparator}
        data={query ? foundItems : trendingItems}
        mt={12}
        numColumns={NUM_COLUMNS}
        renderItem={renderItem}
        onLayout={handleListLayout}
      />
    </Container>
  )
}

export default GifSearch
