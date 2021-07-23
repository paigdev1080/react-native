import { StyleSheet } from 'react-native'
import styled from 'styled-components/native'

import { Image as ImageUI } from 'components/ui'

export const Styles = StyleSheet.create({
  modal: {
    margin: 0,
  },
  video: {
    backgroundColor: 'transparent',
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
})

export const Image = styled(ImageUI)`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
`

export const CoverView = styled.Pressable`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
`
