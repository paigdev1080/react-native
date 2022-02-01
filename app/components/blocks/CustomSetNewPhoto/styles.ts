import { TouchableWithoutFeedback } from 'react-native-gesture-handler'
import styled from 'styled-components/native'
import { margin, MarginProps, padding, PaddingProps } from 'styled-system'

import { getColor } from 'services/theme'

import { Image } from 'components/ui'

export type ContainerProps = MarginProps & PaddingProps

export const Container = styled(TouchableWithoutFeedback)<MarginProps>`
  align-items: center;
  justify-content: center;

  ${margin}
  ${padding}
`

export const Photo = styled(Image).attrs({
  resizeMode: 'cover',
})`
  border-radius: 60px;
  background-color: ${getColor('backgroundPlate')};
`
