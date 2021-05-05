import styled from 'styled-components/native'

import { getColor, getSpace } from 'services/theme'

export const Header = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  height: 66px;
  padding: 0 ${getSpace(5)}px;
`

export const Background = styled.View`
  background-color: ${getColor('background')};
  border-top-left-radius: 12px;
  border-top-right-radius: 12px;
`

export const ContentHolder = styled.View`
  opacity: 0;
  position: absolute;
  top: -99999px;
`
