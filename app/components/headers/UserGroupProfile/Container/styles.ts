import LinearGradient from 'react-native-linear-gradient'
import styled from 'styled-components/native'

import { getColor } from 'services/theme'

import { Image } from 'components/ui'

export const BlankContainer = styled.View`
  background-color: ${getColor('header.container.bg')};
`

export const GradientLayer = styled(LinearGradient).attrs((props) => {
  return {
    colors: [
      getColor('screen.userGroupProfile.header.gradientLayer.from')(props),
      getColor('screen.userGroupProfile.header.gradientLayer.to')(props),
    ],
  }
})`
  position: absolute;
  z-index: 2;
  width: 100%;
  height: 100%;
`

export const BackgroundLayer = styled(Image)`
  position: absolute;
  z-index: 1;
  width: 100%;
  height: 100%;
`
