import { PixelRatio } from 'react-native'
import styled from 'styled-components/native'

import { getColor } from 'services/theme'

// TODO: flex it somehow
export const FlatList = styled.FlatList``

export const ItemSeparator = styled.View`
  height: ${PixelRatio.roundToNearestPixel(0.5)}px;
  background-color: ${getColor('borderUltraLight')};
`
