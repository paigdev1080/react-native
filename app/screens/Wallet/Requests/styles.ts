import { FlatList as RNFlatList, PixelRatio, Platform } from 'react-native'
import { BottomSheetFlatList } from '@gorhom/bottom-sheet'
import styled from 'styled-components/native'
import { padding, PaddingProps } from 'styled-system'

import { getColor } from 'services/theme'

const PlatformList = Platform.select({
  android: BottomSheetFlatList,
  ios: RNFlatList,
})

export const FlatList = styled.FlatList<PaddingProps>`
  ${padding}
`

export const ItemSeparator = styled.View`
  height: ${PixelRatio.roundToNearestPixel(0.5)}px;
  background-color: ${getColor('borderUltraLight')};
`
