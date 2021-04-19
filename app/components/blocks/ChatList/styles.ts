import { PixelRatio } from 'react-native'
import styled from 'styled-components/native'
import { margin, padding } from 'styled-system'

import { getColor } from 'services/theme'

export const List = styled.FlatList.attrs((props) => ({
  contentContainerStyle: {
    ...padding(props),
  },
}))`
  ${margin}
`

export const ItemSeparator = styled.View`
  height: ${PixelRatio.roundToNearestPixel(0.5)}px;
  background-color: ${getColor('borderDefault')};
`
