import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

export const CreateAccountButton = styled.TouchableOpacity<MarginProps>`
  justify-content: center;
  height: 48px;
  padding: 0 ${getSpace(8)}px;
  background-color: ${getColor('background')};
  border-radius: 24px;

  ${margin}
`

export const LoginButton = styled.TouchableOpacity<MarginProps>`
  height: 44px;
  padding: 0 ${getSpace(8)}px;

  ${margin}
`

export const ActivityIndicator = styled.ActivityIndicator.attrs((props) => ({
  color: getColor('background')(props),
  size: 'large',
}))``
