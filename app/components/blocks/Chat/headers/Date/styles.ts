import styled from 'styled-components/native'

import { getColor, getSpace } from 'services/theme'

export const Container = styled.View`
  flex-direction: row;
  align-items: center;
  padding: ${getSpace(5)}px 0;
  background-color: ${getColor('background')};
`

export const Line = styled.View`
  flex: 1;
  height: 1px;
  background-color: ${getColor('chat.header.date.line')};
`

export const Content = styled.View`
  align-items: center;
  justify-content: center;
  height: 30px;
  padding: 0 ${getSpace(3)}px;
  background-color: ${getColor('background')};
  border: solid 1px ${getColor('chat.header.date.line')};
  border-radius: 6px;
`
