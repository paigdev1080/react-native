import LinearGradient from 'react-native-linear-gradient'
import styled from 'styled-components/native'
import { padding } from 'styled-system'

export const Container = styled.View.attrs({
  pointerEvents: 'none',
})`
  flex: 1;
  background-color: transparent;
`

export const Content = styled.View`
  flex: 1;

  ${padding}
`

export const TopGradient = styled(LinearGradient).attrs({
  colors: ['#00000013', '#00000000'],
  pointerEvents: 'none',
})`
  position: absolute;
  width: 100%;
  height: 10px;
  top: 0;
`

export const BottomGradient = styled(LinearGradient).attrs({
  colors: ['#00000000', '#00000013'],
  pointerEvents: 'none',
})`
  position: absolute;
  width: 100%;
  height: 20px;
  bottom: 0;
`
