import { View } from 'react-native'
import styled from 'styled-components/native'
import { padding } from 'styled-system'

import { getColor } from 'services/theme'

export const BarBackground = styled.View`
  height: 2px;
  width: 100%;
  border-radius: 1px;
  background-color: ${getColor('progressBar.bg')};
`

type BarProps = {
  right: number
}

export const Bar = styled(View).attrs(({ right }: BarProps) => ({
  right: `${right}%`,
}))`
  height: 2px;
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  border-radius: 1px;
  background-color: ${getColor('progressBar.bar')};
`

export const Container = styled.View`
  ${padding}
`
