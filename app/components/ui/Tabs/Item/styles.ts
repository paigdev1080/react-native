import { TouchableOpacity } from 'react-native-gesture-handler'
import styled from 'styled-components/native'
import { padding, PaddingProps, styleFn } from 'styled-system'

import IconUI from 'components/ui/Icon'

const containerStretchStyle: styleFn = ({ stretch }) =>
  stretch && {
    flex: 1,
  }

type ContainerProps = PaddingProps & {
  stretch?: boolean
  onPress?: () => void
}

export const Container = styled(TouchableOpacity).attrs((props) => ({
  containerStyle: {
    flexShrink: 1,

    ...containerStretchStyle(props),
  },
}))<ContainerProps>`
  flex: 1;
  flex-direction: row;
  align-items: center;
  justify-content: center;

  ${padding}
`

export const Icon = styled(IconUI)`
  position: absolute;
`
