import styled from 'styled-components/native'
import { padding, PaddingProps } from 'styled-system'

export const Content = styled.Pressable<PaddingProps>`
  flex: 1;
  justify-content: space-between;

  ${padding}
`
