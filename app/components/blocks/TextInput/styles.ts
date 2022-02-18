import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

export const TextInput = styled.TextInput<MarginProps>`
  border-width: 1px;
  border-radius: 8px;
  border-color: ${getColor('input.border')};
  height: 46px;
  padding-horizontal: ${getSpace(3)}px;
  flex-grow: 1;
  ${margin}
`
