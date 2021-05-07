import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

export type ContainerProps = MarginProps

export const Container = styled.View<MarginProps>`
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: center;

  ${margin}
`
