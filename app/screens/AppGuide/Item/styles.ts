import { PixelRatio } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import styled from 'styled-components/native'
import { margin, MarginProps, top, TopProps } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

import { Image, Text } from 'components/ui'

const CIRCLE_SIZE = 207

export const Title = styled(Text)<TopProps>`
  position: absolute;
  left: ${getSpace(5)}px;
  right: ${getSpace(5)}px;

  ${top}
`

export const Description = styled(Text)`
  line-height: 25px;
`

export const OverlayImage = styled(Image)`
  width: 120px;
  height: 242px;
  z-index: 2;
`

export const PreviewCircle = styled(LinearGradient).attrs((props) => ({
  colors: [
    getColor('screen.appGuide.previewCircle.from')(props),
    getColor('screen.appGuide.previewCircle.to')(props),
  ],
  angle: 45,
}))`
  position: absolute;
  width: ${CIRCLE_SIZE}px;
  height: ${CIRCLE_SIZE}px;
  border-radius: ${PixelRatio.roundToNearestPixel(CIRCLE_SIZE / 2)}px;
`

export const OpacityButton = styled.TouchableOpacity.attrs({ activeOpacity: 0.7 })<MarginProps>`
  ${margin}
`
