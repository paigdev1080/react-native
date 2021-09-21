import React, { useEffect, useMemo, useState } from 'react'
import { StackScreenProps } from '@react-navigation/stack'
import { pick } from '@styled-system/props'
import { DataProvider, LayoutProvider, RecyclerListView } from 'recyclerlistview'

import { StakeListItem } from 'components/blocks/ListItems'
import { Column } from 'components/ui'

import Header from './Header'
import SearchInput from './SearchInput'

type Props = StackScreenProps<Record<string, any | undefined>, string>

function DeFiScreen({ ...rest }: Props) {
  const [layout, setLayout] = useState({ width: 0, height: 0 })
  const [dataProvider, setDataProvider] = useState(new DataProvider((r1, r2) => r1 !== r2))

  const generateArray = (n) => {
    const arr = new Array(n)
    for (let i = 0; i < n; i++) {
      arr[i] = i
    }
    return arr
  }

  const handleLayout = (event: any) => {
    setLayout(event.nativeEvent.layout)
  }

  useEffect(() => {
    setDataProvider((prevState) => prevState.cloneWithRows(generateArray(5)))
  }, [])

  const layoutProvider = useMemo(
    () =>
      new LayoutProvider(
        () => 1,
        (type, dim) => {
          dim.width = layout.width
          dim.height = 170
        },
      ),
    [layout],
  )

  const rowRenderer = () => <StakeListItem />

  return (
    <Column stretch>
      <Column {...pick(rest)} stretch>
        <Header />

        <Column mx={5} my={5} stretch>
          <Column mb={5}>
            <SearchInput
              value={null}
              onChangeValue={() => {}}
              onFocus={() => {}}
              onStickersPress={() => {}}
            />
          </Column>

          <Column stretch onLayout={handleLayout}>
            <RecyclerListView
              dataProvider={dataProvider}
              layoutProvider={layoutProvider}
              rowRenderer={rowRenderer}
            />
          </Column>
        </Column>
      </Column>
    </Column>
  )
}

export default DeFiScreen
