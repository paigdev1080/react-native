import { TouchableOpacityProps } from 'react-native'
import { TouchableOpacity } from 'react-native-gesture-handler'
import styled, { css } from 'styled-components/native'
import { padding, PaddingProps, styleFn } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

import { Image, Text } from 'components/ui'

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

export const Bubble = styled(TouchableOpacity).attrs({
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

export const Content = styled(Text)`
  line-height: 21px;
  color: ${getColor('chat.userMessageItem.content.color')};
`

export const Time = styled(Text)`
  color: ${getColor('chat.userMessageItem.time.color')};
`

export const ImageAttachment = styled(Image)`
  border-radius: ${getSpace(3)}px;
`
