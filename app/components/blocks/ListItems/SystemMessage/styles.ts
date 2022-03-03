import { themeGet } from '@styled-system/theme-get'
import styled from 'styled-components/native'

import { Text } from 'components/ui'

export const Value = styled(Text).attrs({
  numberOfLines: 2,
})`
  text-align: center;
  font-size: ${themeGet('fontSizes.0')}px;
  color: ${themeGet('colors.textClue')};
`
