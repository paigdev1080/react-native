import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

export type ContainerProps = MarginProps

export const Container = styled.View<ContainerProps>`
  flex: 1;
  flex-direction: row;
  align-items: center;
  height: 33px;
  border-radius: 8px;

  ${margin};
`
