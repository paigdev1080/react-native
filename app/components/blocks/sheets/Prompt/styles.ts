import { TouchableOpacity } from 'react-native-gesture-handler'
import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

type CloseContainerProps = MarginProps

export const CloseContainer = styled(TouchableOpacity).attrs((props) => ({
  activeOpacity: 0.7,
  containerStyle: {
    position: 'absolute',
    top: 0,
    right: 0,
    ...margin(props),
  },
}))<CloseContainerProps>``
