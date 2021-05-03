import styled, { css } from 'styled-components/native'
import { padding, PaddingProps, styleFn } from 'styled-system'

export const Container = styled.TouchableOpacity<PaddingProps>`
  flex-direction: row;
  align-items: center;
  height: 74px;

  ${padding}
`
