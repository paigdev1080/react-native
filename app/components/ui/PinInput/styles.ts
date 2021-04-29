import styled from 'styled-components/native'

import { getColor } from 'services/theme'

const DOT_SIZE = 8

const Dot = styled.View`
  width: ${DOT_SIZE}px;
  height: ${DOT_SIZE}px;
  border-radius: ${DOT_SIZE / 2}px;
`

export const Placeholder = styled(Dot)`
  background-color: ${getColor('genericControlDisabled')};
`

export const Mask = styled(Dot)`
  background-color: ${getColor('genericControlSecondary')};
`
