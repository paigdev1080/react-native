import { StyleSheet } from 'react-native'
import styled from 'styled-components/native'

import { getColor } from 'services/theme'

const Styles = StyleSheet.create({
  modal: {
    alignItems: 'center',
    justifyContent: 'center',
    margin: 0,
  },
})

export const Content = styled.View`
  align-items: center;
  justify-content: center;
  width: 200px;
  height: 160px;
  background-color: ${getColor('background')};
  border-radius: 8px;
`

export const ActivityIndicator = styled.ActivityIndicator.attrs((props) => ({
  color: getColor('genericPrimary')(props),
  size: 'large',
}))``

export default Styles
