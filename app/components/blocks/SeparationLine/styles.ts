import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

export const Line = styled.View<MarginProps>`
  height: 0.5px;
  width: 100%;
  padding-horizontal: ${getSpace(5)}px;
  background-color: ${getColor('list.separator.bg')};
  ${margin}
`
