import { themeGet } from '@styled-system/theme-get'
import styled from 'styled-components/native'

export const VerticalLine = styled.View`
  position: absolute;
  width: 2px;
  left: 0;
  top: 0;
  bottom: 0;
  background-color: ${themeGet('colors.genericControlSecondary')};
  border-radius: ${themeGet('space.1')}px;
`
