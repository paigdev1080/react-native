import styled from 'styled-components/native'
import { margin, MarginProps, padding, PaddingProps } from 'styled-system'

import { getSpace } from 'services/theme'

export type ListProps = MarginProps & PaddingProps

export const List = styled.FlatList.attrs((props) => ({
  centerContent: true,
  contentContainerStyle: {
    flexGrow: 1,
    justifyContent: 'center',
    ...padding(props),
  },
  horizontal: true,
  showsHorizontalScrollIndicator: false,
}))<ListProps>`
  ${margin}
`

export const ItemSeparator = styled.View`
  width: ${getSpace(2)}px;
`
