import styled from 'styled-components/native'

import { getColor } from 'services/theme'

const CONTENT_BORDER_RADIUS = 20

export const Content = styled.View`
  flex: 1;
  background-color: ${getColor('background')};
  border-top-left-radius: ${CONTENT_BORDER_RADIUS}px;
  border-top-right-radius: ${CONTENT_BORDER_RADIUS}px;
  overflow: hidden;
`
