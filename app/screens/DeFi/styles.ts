import styled from 'styled-components/native'
import { margin, MarginProps, padding, PaddingProps } from 'styled-system'

export const INTER_ITEM_OFFSET = 10

export const FlatList = styled.FlatList.attrs((props) => ({
  contentContainerStyle: {
    ...padding(props),
  },
  showsVerticalScrollIndicator: false,
}))<MarginProps & PaddingProps>`
  ${margin}
`
export const ItemSeparator = styled.View`
  height: ${INTER_ITEM_OFFSET}px;
`
