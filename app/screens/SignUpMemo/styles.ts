import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

export const RefreshButton = styled.TouchableOpacity.attrs({ activeOpacity: 0.7 })<MarginProps>`
  flex-direction: row;
  padding: ${getSpace(3)}px ${getSpace(4)}px;

  ${margin}
`

export const InfoContainer = styled.View<MarginProps>`
  align-items: center;
  padding: ${getSpace(4)}px;
  background-color: ${getColor('screen.signUpMemo.info.background')};
  border-radius: ${getSpace(2)}px;

  ${margin}
`
