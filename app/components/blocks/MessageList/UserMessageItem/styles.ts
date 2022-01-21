import { TouchableOpacityProps } from 'react-native'
import styled, { css } from 'styled-components/native'
import { padding, PaddingProps, styleFn } from 'styled-system'

import { getColor } from 'services/theme'

import { Text } from 'components/ui'

type BubbleProps = PaddingProps &
  TouchableOpacityProps & {
    incoming?: boolean
  }

export const ATTACHMENT_SIZE = 160

const bubbleIncomingCss: styleFn = ({ incoming }) =>
  incoming &&
  css`
    background-color: ${getColor('chat.userMessageItem.bubble.incoming.bg')};
  `

export const Bubble = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})<BubbleProps>`
  flex-shrink: 1;
  justify-content: center;
  min-width: 22px;
  min-height: 44px;
  border-radius: 8px;
  background-color: ${getColor('chat.userMessageItem.bubble.bg')};

  ${padding}
  ${bubbleIncomingCss}
`

export const Time = styled(Text)`
  color: ${getColor('chat.userMessageItem.time.color')};
`
