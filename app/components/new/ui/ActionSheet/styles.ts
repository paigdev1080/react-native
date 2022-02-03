import { StyleSheet } from 'react-native'
import styled from 'styled-components/native'

import { getColor, getSpace } from 'services/theme'

const CONTENT_BORDER_RADIUS = 20

export const Content = styled.View`
  padding: ${getSpace(6)}px ${getSpace(5)}px;
  background-color: ${getColor('background')};
  border-top-left-radius: ${CONTENT_BORDER_RADIUS}px;
  border-top-right-radius: ${CONTENT_BORDER_RADIUS}px;
`

export default StyleSheet.create({
  modal: { justifyContent: 'flex-end', margin: 0 },
})
