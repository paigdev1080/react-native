import styled from 'styled-components/native'
import { opacity, OpacityProps } from 'styled-system'

export const Container = styled.View<OpacityProps>`
  height: 100%;

  ${opacity}
`
