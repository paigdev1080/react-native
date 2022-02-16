import styled from 'styled-components/native'

import { getSpace } from 'services/theme'

export const Container = styled.TouchableOpacity`
  padding-horizontal: ${getSpace(5)}px;
  padding-vertical: ${getSpace(4)}px;
  justify-content: center;
`
