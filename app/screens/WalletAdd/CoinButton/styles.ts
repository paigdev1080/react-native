import { TouchableOpacityProps } from 'react-native'
import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

export type ContainerProps = TouchableOpacityProps & MarginProps

export const Container = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})<ContainerProps>`
  flex-direction: row;
  align-items: center;
  height: 48px;
  padding: 0 ${getSpace(3)}px;
  border: solid 1px ${getColor('borderUltraLight')};
  border-radius: 4px;

  ${margin}
`
