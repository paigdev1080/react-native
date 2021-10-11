import styled from 'styled-components/native'

import { getColor } from 'services/theme'

const THUMB_RADIUS = 11

export const Container = styled.View`
  width: ${THUMB_RADIUS * 2}px;
  height: ${THUMB_RADIUS * 2}px;
  border-radius: ${THUMB_RADIUS};
  border-width: 5;
  border-color: ${getColor('genericControlSecondary')};
  background-color: ${getColor('genericControlSecondary')}; ;
`
