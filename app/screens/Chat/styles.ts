import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

type FABContainerProps = MarginProps

export const FABContainer = styled.View<FABContainerProps>`
  position: absolute;
  bottom: 0;
  right: 0;

  ${margin}
`
