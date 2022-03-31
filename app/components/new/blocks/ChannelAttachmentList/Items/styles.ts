import RNVideo from 'react-native-video'
import styled from 'styled-components/native'
import { margin, MarginProps, size, SizeProps } from 'styled-system'

import { Image as ImageUI } from 'components/ui'

export type GridContainerProps = MarginProps & SizeProps

export const ListContainer = styled.View`
  height: 40px;
  background-color: royalblue;
`

export const GridContainer = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})<GridContainerProps>`
  ${margin}
  ${size}
`

export const Video = styled(RNVideo)`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
`

export const Image = styled(ImageUI)`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
`
