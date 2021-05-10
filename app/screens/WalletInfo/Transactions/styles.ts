import { PixelRatio } from 'react-native'
import styled from 'styled-components/native'
import { padding, PaddingProps } from 'styled-system'

import { getColor } from 'services/theme'

export const FlatList = styled.FlatList<PaddingProps>`
  ${padding}
`

export const ItemSeparator = styled.View`
  height: ${PixelRatio.roundToNearestPixel(0.5)}px;
  background-color: ${getColor('borderUltraLight')};
`
