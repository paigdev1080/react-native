import styled, { css } from 'styled-components/native'
import { padding, PaddingProps, styleFn } from 'styled-system'

import { getColor, getFontSize, getLineHeight } from 'services/theme'

import { Text } from 'components/ui'

type BubbleProps = PaddingProps & {
  incoming: boolean
}

const bubbleIncomingCss: styleFn = ({ incoming }) =>
  incoming &&
  css`
    background-color: ${getColor('chat.bubble.incoming.bg')};
  `

export const Bubble = styled.View<BubbleProps>`
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  border-radius: 8px;
  background-color: ${getColor('chat.bubble.bg')};

  ${padding}
  ${bubbleIncomingCss}
`

export const Content = styled(Text)`
  color: ${getColor('chat.content.color')};
`

// export const Message = styled.View<MessageDirection>`
//   min-height: 44px;
//   min-width: 44px;
//   padding: ${getSpace(4)}px ${getSpace(3)}px;
//   border-radius: ${getSpace(3)}px;
//   background-color: ${getColor('chat.item.text.messageBackground.default')};

//   ${messageIncomingCss}
// `
