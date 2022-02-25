import { themeGet } from '@styled-system/theme-get'
import VideoRN from 'react-native-video'
import styled from 'styled-components/native'

export const Video = styled(VideoRN)`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  border-radius: ${themeGet('space.3')}px;
`

export const PlayButtonContainer = styled.View`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  align-items: center;
  justify-content: center;
`
