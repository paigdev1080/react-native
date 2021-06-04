import { View } from 'react-native'
import styled from 'styled-components/native'

import { getColor } from 'services/theme'

export const BarBackground = styled.View`
  height: 2px;
  width: 100%;
  z-index: 0;
  position: absolute;
  border-radius: 1px;
  background-color: ${getColor('progressBar.bg')};
`

type BarProps = {
  width: number
}

export const Bar = styled(View).attrs(({ width }: BarProps) => ({
  width: `${width}%`,
}))`
  height: 2px;
  z-index: 1;
  border-radius: 1px;
  background-color: ${getColor('progressBar.bar')};
`

export const Container = styled.View`
  flex: 1;
`
