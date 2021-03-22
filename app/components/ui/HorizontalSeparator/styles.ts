import styled from 'styled-components/native'

import { getColor } from 'services/theme'

import Text from 'components/ui/Text'

export const Title = styled(Text).attrs({
  fontSize: 0,
  color: 'textNeutral',
  numberOfLines: 2,
})`
  flex-shrink: 1;
  text-align: center;
`

export const Line = styled.View`
  flex-grow: 1;
  min-width: 10%;
  height: 1px;
  background-color: ${getColor('borderLight')};
`
