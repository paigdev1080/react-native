import styled from 'styled-components/native'
import { padding, PaddingProps } from 'styled-system'

import { getColor } from 'services/theme'

import { Text } from 'components/ui'

type ContainerProps = PaddingProps

export const Container = styled.View<ContainerProps>`
  flex-direction: row;
  align-items: center;

  ${padding}
`

export const Line = styled.View`
  flex: 1;
  height: 1px;
  background-color: ${getColor('chat.dateSeparatorItem.line.bg')};
`

type ContentProps = PaddingProps

export const Content = styled.View<ContentProps>`
  align-items: center;
  justify-content: center;
  height: 30px;
  background-color: ${getColor('chat.dateSeparatorItem.content.bg')};
  border: solid 1px ${getColor('chat.dateSeparatorItem.content.borderColor')};
  border-radius: 15px;

  ${padding}
`

export const Date = styled(Text)`
  color: ${getColor('chat.dateSeparatorItem.date.color')};
`
