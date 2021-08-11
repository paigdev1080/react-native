import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

export const MemoInput = styled.TextInput.attrs({
  autoCapitalize: 'none',
  autoCorrect: false,
  multiline: true,
})<MarginProps>`
  height: 120px;
  width: 100%;
  padding: ${getSpace(4)}px;
  border: solid 1px ${getColor('borderLight')};
  border-radius: ${getSpace(2)}px;
  color: ${getColor('textPrimary')};

  ${margin}
`
