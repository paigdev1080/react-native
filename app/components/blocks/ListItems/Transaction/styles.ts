import styled from 'styled-components/native'
import { padding, PaddingProps, width, WidthProps } from 'styled-system'

export type ContainerProps = PaddingProps & WidthProps

export const Container = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
  p: 3,
})<ContainerProps>`
  height: 106px;
  border-radius: 4px;
  overflow: hidden;
  justify-content: space-between;
  background: black;

  ${padding}
  ${width}
`
