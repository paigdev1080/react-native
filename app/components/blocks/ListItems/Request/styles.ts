import styled from 'styled-components/native'
import { padding, PaddingProps, width, WidthProps } from 'styled-system'

export type ContainerProps = PaddingProps & WidthProps

export const Container = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})<ContainerProps>`
  flex-direction: row;
  align-items: center;
  height: 74px;

  ${padding}
  ${width}
`
