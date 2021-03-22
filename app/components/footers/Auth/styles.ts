import styled from 'styled-components/native'

import { Text } from 'components/ui'

export const LinksSeparator = styled(Text).attrs({
  color: 'textNeutral',
  children: ' • ',
})`
  line-height: 20px;
`
