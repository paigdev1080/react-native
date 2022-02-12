import { themeGet } from '@styled-system/theme-get'
import styled from 'styled-components/native'

export const ItemSeparator = styled.View`
  height: 1px;
  background-color: ${themeGet('colors.list.separator.bg')};
`
