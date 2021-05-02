import styled from 'styled-components/native'

import { getSpace } from 'services/theme'

import { FlatList } from 'components/ui'

export const List = styled(FlatList).attrs({
  numColumns: 2,
  columnWrapperStyle: {
    flex: 1,
    justifyContent: 'space-between',
  },
})``

export const ItemSeparator = styled.View`
  height: ${getSpace(4)}px;
`
