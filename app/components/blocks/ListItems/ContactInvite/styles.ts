import styled from 'styled-components/native'
import { padding, PaddingProps } from 'styled-system'

export type ContainerProps = PaddingProps

export const Container = styled.View<ContainerProps>`
  align-items: center;
  flex-direction: row;

  ${padding}
`
