import { StyleSheet } from 'react-native'
import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

const SeparationLine = styled.View<MarginProps>`
  height: ${StyleSheet.hairlineWidth}px;
  width: 100%;
  padding: 0 ${getSpace(5)}px;
  background-color: ${getColor('list.separator.bg')};

  ${margin}
`

export default SeparationLine
