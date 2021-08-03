import { StyleSheet } from 'react-native'
import styled from 'styled-components/native'
import { left, LeftProps, margin, MarginProps, width, WidthProps } from 'styled-system'

import { getColor } from 'services/theme'

type CellProps = LeftProps & WidthProps

export const Cell = styled.View<CellProps>`
  position: absolute;
  align-items: center;

  ${left}
  ${width}
`

export const Separator = styled.View<MarginProps>`
  background-color: ${getColor('backgroundPlate')};
  height: ${StyleSheet.hairlineWidth}px;

  ${margin}
`
