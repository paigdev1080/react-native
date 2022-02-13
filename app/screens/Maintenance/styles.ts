import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

export const Content = styled.View`
  align-items: center;
  justify-content: center;
  padding: ${getSpace(7)}px ${getSpace(6)}px;
  background-color: ${getColor('background')};
  border-radius: ${getSpace(3)}px;
`

export const Button = styled.TouchableOpacity.attrs({
  activeOpacity: 0.8,
})<MarginProps>`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  width: 240px;
  height: 50px;
  background-color: ${getColor('genericControlSecondary')};
  border-radius: ${getSpace(2)}px;

  ${margin}
`
