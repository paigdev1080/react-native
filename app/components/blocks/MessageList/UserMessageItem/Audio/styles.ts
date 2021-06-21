import styled from 'styled-components/native'
import { width, WidthProps } from 'styled-system'

import { getSpace } from 'services/theme'

export const Content = styled.View<WidthProps>`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  height: 56px;
  padding: ${getSpace(5)}px;

  ${width}
`
