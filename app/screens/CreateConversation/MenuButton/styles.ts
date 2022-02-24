import styled from 'styled-components/native'

import { getSpace } from 'services/theme'

export const Container = styled.TouchableOpacity`
  padding: ${getSpace(4)}px ${getSpace(5)}px;
  align-items: center;
  flex-direction: row;
`
