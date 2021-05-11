import styled from 'styled-components/native'

import { getColor } from 'services/theme'

const SCROLL_VIEW_HEADER_HEIGHT = 9999

export const ScrollViewHeader = styled.View`
  position: absolute;
  height: ${SCROLL_VIEW_HEADER_HEIGHT}px;
  top: -${SCROLL_VIEW_HEADER_HEIGHT}px;
  left: 0;
  right: 0;
  background-color: ${getColor('background')};
`

export const Item = styled.View`
  flex-shrink: 0;
  width: 100px;
`
