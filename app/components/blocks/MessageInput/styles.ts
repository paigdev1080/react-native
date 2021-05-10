import { TouchableOpacity } from 'react-native-gesture-handler'
import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

type EditMessageProps = MarginProps

export const EditMessage = styled(TouchableOpacity).attrs({
  activeOpacity: 0.7,
})<EditMessageProps>`
  flex-direction: row;
  align-items: center;

  ${margin}
`
