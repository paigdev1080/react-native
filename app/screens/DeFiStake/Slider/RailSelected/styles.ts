import styled from 'styled-components/native'

import { getColor } from 'services/theme'

export const Container = styled.View`
  height: 8;
  background-color: ${getColor('genericControlSecondary')};
  border-radius: 4;
`
