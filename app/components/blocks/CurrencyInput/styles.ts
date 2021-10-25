import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

export type ContainerProps = MarginProps

export const Container = styled.View<ContainerProps>`
  height: 54px;
  flex-direction: row;
  align-items: center;
  border: solid 1px ${getColor('list.border.color')};
  border-radius: ${getSpace(2)}px;
  padding: 0 ${getSpace(5)}px;

  ${margin}
`

export const Content = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  max-width: 100%;
  overflow: hidden;
`

export const LabelContainer = styled.View`
  position: absolute;
  left: 15px;
  top: -8px;
  background-color: ${getColor('list.background.color')};
  padding: 0 3px;
`

export const TextInput = styled.TextInput`
  font-size: 16px;
  flex-grow: 1;
  padding-left: 11px;
`
