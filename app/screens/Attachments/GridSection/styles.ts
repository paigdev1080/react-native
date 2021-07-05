import styled from 'styled-components/native'

export const INTER_ITEM_OFFSET = 2

export const FlatList = styled.FlatList.attrs({
  columnWrapperStyle: {
    justifyContent: 'space-between',
  },
})``

export const ItemSeparator = styled.View`
  height: ${INTER_ITEM_OFFSET}px;
`
