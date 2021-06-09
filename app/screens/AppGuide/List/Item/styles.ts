import LinearGradient from 'react-native-linear-gradient'
import styled from 'styled-components/native'

import { getColor } from 'services/theme'

import { Image, Text } from 'components/ui'

export const Description = styled(Text)`
  line-height: 25px;
`

export const OverlayImage = styled(Image)`
  position: absolute;
  z-index: 2;
`

export const PreviewCircle = styled(LinearGradient).attrs(() => ({
  colors: ['#f0f0f0', '#f9f9f9'],
  angle: 45,
}))`
  width: 207px;
  height: 207px;
  border-radius: 104px;
`

export const OpacityButton = styled.TouchableOpacity.attrs({ activeOpacity: 0.7 })``
