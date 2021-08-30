import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

export type ContainerProps = MarginProps

export const Container = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})<ContainerProps>`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;

  ${margin}
`
