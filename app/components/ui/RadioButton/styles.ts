import styled from 'styled-components/native'
import { height, HeightProps, margin, MarginProps, padding, PaddingProps } from 'styled-system'

export type ContainerProps = HeightProps & MarginProps & PaddingProps

export const Container = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})<ContainerProps>`
  flex-direction: row;
  align-items: center;
  height: 40px;

  ${height}
  ${margin}
  ${padding}
`
