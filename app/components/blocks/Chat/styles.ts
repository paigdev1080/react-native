import styled from 'styled-components/native'
import { margin, padding, PaddingProps } from 'styled-system'

import { getSpace } from 'services/theme'

export const List = styled.SectionList.attrs((props) => ({
  contentContainerStyle: {
    ...padding(props),
  },
}))<PaddingProps>`
  ${margin}
`

export const ItemSeparator = styled.View`
  height: ${getSpace(2)}px;
`
