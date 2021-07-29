import styled from 'styled-components/native'
import { margin, MarginProps, padding, PaddingProps } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

export type ContainerProps = MarginProps & PaddingProps

export const INTER_ITEM_OFFSET = 2

export const Container = styled.View<ContainerProps>`
  height: 250px;

  ${margin}
  ${padding}
`

export const SearchInput = styled.TextInput.attrs({
  textAlign: 'center',
  textAlignVertical: 'center',
})`
  flex: 1;
  height: 33px;
  padding: 0;
  border-radius: ${getSpace(3)}px;
  background-color: ${getColor('block.gifSearch.searchInput.backgroundColor')};
`

export const FlatList = styled.FlatList.attrs({
  showsVerticalScrollIndicator: false,
})<MarginProps>`
  border-radius: 8px;

  ${margin}
`

export const ItemSeparator = styled.View`
  height: ${INTER_ITEM_OFFSET}px;
`
