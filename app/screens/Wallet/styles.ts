import styled from 'styled-components/native'

import { getColor } from 'services/theme'

export const HEADER_HEIGHT = 190
export const SHEET_CONTAINER_BORDER_RADIUS = 20

export const SheetContainer = styled.View`
  flex: 1;
  background-color: ${getColor('background')};
  border-top-left-radius: ${SHEET_CONTAINER_BORDER_RADIUS}px;
  border-top-right-radius: ${SHEET_CONTAINER_BORDER_RADIUS}px;
`
