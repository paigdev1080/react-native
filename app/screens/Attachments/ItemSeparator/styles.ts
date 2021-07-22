import { StyleSheet } from 'react-native'
import styled from 'styled-components/native'

import { getColor, getSpace } from 'services/theme'

export const Container = styled.View`
  height: 22px;
  padding-top: ${getSpace(4)}px;
`

export const Line = styled.View`
  height: ${StyleSheet.hairlineWidth}px;
  background-color: ${getColor('genericControlPaleSecondary')};
`
