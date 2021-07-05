import styled from 'styled-components/native'
import { margin, MarginProps, padding, PaddingProps } from 'styled-system'

import { getSpace } from 'services/theme'

export type ListProps = MarginProps & PaddingProps

export const ITEM_SIZE = 60

export const List = styled.FlatList.attrs((props) => ({
  alwaysBounceHorizontal: false,
  contentContainerStyle: {
    ...padding(props),
  },
  horizontal: true,
  showsHorizontalScrollIndicator: false,
}))`
  ${margin}
`

export const ItemSeparator = styled.View`
  width: ${getSpace(3)}px;
`
