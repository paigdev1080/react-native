import styled from 'styled-components/native'

import { getColor, getSpace } from 'services/theme'

export const Container = styled.View`
  padding: ${getSpace(3)}px ${getSpace(5)}px;
  background-color: ${getColor('backgroundAccent')};
`
