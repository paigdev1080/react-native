import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

export const INTER_ITEM_OFFSET = 10

export const FlatList = styled.FlatList.attrs({
  showsVerticalScrollIndicator: false,
})<MarginProps>`
  border-radius: 8px;

  ${margin}
`
export const ItemSeparator = styled.View`
  height: ${INTER_ITEM_OFFSET}px;
`
