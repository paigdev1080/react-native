import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

type ContainerProps = MarginProps & {
  flip?: boolean
}

export const Container = styled.View.attrs(({ flip }: ContainerProps) => ({
  transform: flip ? [{ rotate: '180deg' }] : undefined,
}))<ContainerProps>`
  ${margin}
`
