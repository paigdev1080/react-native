import styled from 'styled-components/native'
import { padding, PaddingProps, width, WidthProps } from 'styled-system'

export type ContainerProps = PaddingProps & WidthProps

export const Container = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
  p: 3,
})<ContainerProps>`
  height: 74px;
  overflow: hidden;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;

  ${padding}
  ${width}
`
