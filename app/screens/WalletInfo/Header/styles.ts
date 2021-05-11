import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

export const Container = styled.View`
  padding: 0 ${getSpace(5)}px;
`

export const BackButton = styled.TouchableOpacity.attrs({ activeOpacity: 0.7 })`
  align-items: center;
  flex-direction: row;
`

export const WalletAddress = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})<MarginProps>`
  flex: 1;
  align-items: center;
  justify-content: center;
  height: 30px;
  padding: 0 ${getSpace(3)}px;
  background-color: ${getColor('screen.walletInfo.header.walletAddressBackground')};
  border-radius: ${getSpace(3)}px;

  ${margin}
`
