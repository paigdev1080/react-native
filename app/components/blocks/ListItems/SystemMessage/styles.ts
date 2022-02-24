import { themeGet } from '@styled-system/theme-get'
import styled from 'styled-components/native'

import { Text } from 'components/ui'

export const Value = styled(Text).attrs({
  numberOfLines: 2,
})`
  font-size: ${themeGet('fontSizes.0')}px;
  text-align: center;
  color: ${themeGet('colors.textClue')};
`
