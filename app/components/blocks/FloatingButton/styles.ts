import styled from 'styled-components/native'
import { position, PositionProps } from 'styled-system'

export type ContainerProps = PositionProps

export const Container = styled.View<ContainerProps>`
  position: absolute;

  ${position}
`
