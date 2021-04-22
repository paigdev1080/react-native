import styled from 'styled-components/native'

import { FlatList } from 'components/ui'

export const List = styled(FlatList).attrs({
  numColumns: 2,
  columnWrapperStyle: {
    justifyContent: 'space-between',
  },
})``
