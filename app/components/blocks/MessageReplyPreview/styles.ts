import styled from 'styled-components/native'
import { padding, PaddingProps } from 'styled-system'

export const CancelButton = styled.TouchableOpacity<PaddingProps>`
  align-items: flex-end;
  justify-content: center;
  width: 50px;
  height: 100%;

  ${padding}
`
