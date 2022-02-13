import styled from 'styled-components/native'
import { layout, LayoutProps, margin, MarginProps } from 'styled-system'

import { getSpace } from 'services/theme'

import { Container } from 'screens/DeFi/Header/Button/styles' // TODO: just wow

export const Content = styled.View`
  flex-direction: row;
  align-items: center;
  height: 46px;
  padding: 0 ${getSpace(4)}px;
  border: 1px solid #e6e6e6;
  border-radius: 8px;
`

type ButtonContainer = LayoutProps & MarginProps
export const ButtonContainer = styled(Container)<ButtonContainer>`
  flex: 1;
  flex-direction: row;

  ${layout}
  ${margin}
`
