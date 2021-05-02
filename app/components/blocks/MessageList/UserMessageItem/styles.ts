import styled, { css } from 'styled-components/native'
import { padding, PaddingProps, styleFn } from 'styled-system'

import { getColor } from 'services/theme'

import { Text } from 'components/ui'

type BubbleProps = PaddingProps & {
  incoming: boolean
}

const bubbleIncomingCss: styleFn = ({ incoming }) =>
  incoming &&
  css`
    background-color: ${getColor('chat.userMessageItem.bubble.incoming.bg')};
  `

export const Bubble = styled.View<BubbleProps>`
  flex-shrink: 1;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  border-radius: 8px;
  background-color: ${getColor('chat.userMessageItem.bubble.bg')};

  ${padding}
  ${bubbleIncomingCss}
`

export const Content = styled(Text)`
  color: ${getColor('chat.userMessageItem.content.color')};
`

export const Time = styled(Text)`
  color: ${getColor('chat.userMessageItem.time.color')};
`
