import styled from 'styled-components/native'
import {
  border,
  BorderProps,
  borderRadius,
  BorderRadiusProps,
  layout,
  LayoutProps,
  margin,
  MarginProps,
} from 'styled-system'

import { getSpace } from 'services/theme'

import { Container } from 'screens/DeFi/Header/Button/styles' // TODO: just wow

import { Column } from 'components/ui'

export const Content = styled.View`
  flex-direction: row;
  align-items: center;
  height: 46px;
  padding: 0 ${getSpace(4)}px;
  border: 1px solid #e6e6e6;
  border-radius: 8px;
`

type InviteLinkChannel = BorderProps & BorderRadiusProps
export const InviteLinkChannel = styled(Column)<InviteLinkChannel>`
  ${border}
  ${borderRadius}
`

type ButtonContainer = LayoutProps & MarginProps
export const ButtonContainer = styled(Container)<ButtonContainer>`
  flex-direction: row;
  ${layout}
  ${margin}
`
