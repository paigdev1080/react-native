import styled from 'styled-components/native'
import { space, SpaceProps } from 'styled-system'

type ContainerProps = SpaceProps

export const Container = styled.View<ContainerProps>`
  position: absolute;

  ${space}
`
