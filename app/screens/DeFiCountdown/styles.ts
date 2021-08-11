import { StyleSheet } from 'react-native'
import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

import { getColor } from 'services/theme'

export const Separator = styled.View<MarginProps>`
  background-color: ${getColor('backgroundPlate')};
  height: ${StyleSheet.hairlineWidth}px;

  ${margin}
`
