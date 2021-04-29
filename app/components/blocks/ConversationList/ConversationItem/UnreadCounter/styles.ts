import styled from 'styled-components/native'
import { margin, MarginProps, padding, PaddingProps } from 'styled-system'

import { getColor } from 'services/theme'

import { Text } from 'components/ui'

type ContainerProps = MarginProps & PaddingProps

export const Container = styled.View<ContainerProps>`
  height: 20px;
  min-width: 30px;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  background-color: ${getColor('chat.conversationItem.unreadCounterContainer.bg')};

  ${margin}
  ${padding}
`

export const Value = styled(Text)`
  color: ${getColor('chat.conversationItem.unreadCounterValue.color')};
`
