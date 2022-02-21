import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

const TextInput = styled.TextInput.attrs((props) => ({
  placeholderTextColor: getColor('textPlaceholder')(props),
}))<MarginProps>`
  border-width: 1px;
  border-radius: 8px;
  border-color: ${getColor('input.border')};
  color: ${getColor('textPrimary')};
  height: 46px;
  padding-horizontal: ${getSpace(3)}px;
  flex-grow: 1;
  ${margin}
`

export default TextInput
