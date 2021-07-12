import styled from 'styled-components/native'
import { position, PositionProps } from 'styled-system'

export const SelectionContainer = styled.View<PositionProps>`
  position: absolute;

  ${position}
`
