import { TouchableOpacity } from 'react-native-gesture-handler'
import styled from 'styled-components/native'
import { margin, MarginProps, padding, PaddingProps } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

export type ContainerProps = MarginProps & PaddingProps

export const Container = styled(TouchableOpacity)<ContainerProps>`
  height: 48px;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  border-width: 1px;
  border-color: ${getColor('socialButtonBorder')};
  background-color: ${getColor('socialButtonBackground')};

  ${margin}
  ${padding}
`

export const IconContainer = styled.View`
  position: absolute;
  top: 0;
  left: ${getSpace(5)}px;
  bottom: 0;
  align-items: center;
  justify-content: center;
`
