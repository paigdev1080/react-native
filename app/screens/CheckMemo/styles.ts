import { PixelRatio } from 'react-native'
import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

export const TextInput = styled.TextInput.attrs({ multiline: true, textAlignVertical: 'top' })`
  height: 120px;
  width: 100%;
  padding: ${getSpace(4)}px;
  border: solid ${PixelRatio.roundToNearestPixel(0.5)}px ${getColor('borderLightest')};
  border-radius: ${getSpace(2)}px;
  color: ${getColor('screen.checkMemo.textInputColor')};
`

export const ClearButton = styled.TouchableOpacity.attrs({ activeOpacity: 0.7 })<MarginProps>`
  flex-direction: row;
  padding: ${getSpace(3)}px ${getSpace(4)}px;

  ${margin}
`
