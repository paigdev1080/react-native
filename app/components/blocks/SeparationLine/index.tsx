import { StyleSheet } from 'react-native'
import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

const SeparationLine = styled.View<MarginProps>`
  height: ${StyleSheet.hairlineWidth};
  width: 100%;
  padding-horizontal: ${getSpace(5)}px;
  background-color: ${getColor('list.separator.bg')};
  ${margin}
`

export default SeparationLine
