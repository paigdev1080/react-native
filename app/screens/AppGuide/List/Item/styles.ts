import LinearGradient from 'react-native-linear-gradient'
import styled from 'styled-components/native'

import { getColor } from 'services/theme'

import { Image, Text } from 'components/ui'

export const Description = styled(Text)`
  line-height: 25px;
`

export const OverlayImage = styled(Image)`
  width: 120px;
  height: 242px;
  position: absolute;
  z-index: 2;
`

export const PreviewCircle = styled(LinearGradient).attrs((props) => ({
  colors: [
    getColor('screen.appGuide.previewCircle.from')(props),
    getColor('screen.appGuide.previewCircle.to')(props),
  ],
  angle: 45,
}))`
  width: 207px;
  height: 207px;
  border-radius: 104px;
`

export const OpacityButton = styled.TouchableOpacity.attrs({ activeOpacity: 0.7 })``
