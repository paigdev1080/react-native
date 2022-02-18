import styled from 'styled-components/native'

import { getSpace } from 'services/theme'

import { Column, Row } from 'components/ui'

export const ContentRow = styled(Row)`
  align-items: center;
`

export const HeaderContainer = styled(Column)`
  padding: ${getSpace(5)}px;
`
