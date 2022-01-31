import styled from 'styled-components/native'

import { getColor } from 'services/theme'

export const VerticalLine = styled.View`
  position: absolute;
  width: 2px;
  left: 0;
  top: 0;
  bottom: 0;
  background-color: ${getColor('genericControlSecondary')};
`
