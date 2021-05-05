import { TouchableOpacity } from 'react-native-gesture-handler'
import styled from 'styled-components/native'
import { padding, PaddingProps } from 'styled-system'

type ContainerProps = PaddingProps

export const Container = styled(TouchableOpacity).attrs({
  activeOpacity: 0.7,
})<ContainerProps>`
  height: 40px;
  flex-direction: row;
  align-items: center;

  ${padding}
`
