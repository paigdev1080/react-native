import { TouchableOpacityProps } from 'react-native'
import { TouchableOpacity } from 'react-native-gesture-handler'
import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

type ContainerProps = TouchableOpacityProps & MarginProps

export const Container = styled(TouchableOpacity).attrs({
  activeOpacity: 0.7,
  containerStyle: {
    flex: 1,
  },
})<ContainerProps>`
  flex: 1;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  height: 50;
  ${margin}
`
