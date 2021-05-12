import { TouchableOpacity } from 'react-native-gesture-handler'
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
    background-color: ${getColor('chat.participantItem.bubble.incoming.bg')};
  `

export const Bubble = styled(TouchableOpacity).attrs({
  activeOpacity: 0.7,
})<BubbleProps>`
  flex-shrink: 1;
  justify-content: center;
  min-width: 22px;
  min-height: 44px;
  border-radius: 8px;
  background-color: ${getColor('chat.participantItem.bubble.bg')};

  ${padding}
  ${bubbleIncomingCss}
`

export const Content = styled(Text)`
  line-height: 21px;
  color: ${getColor('chat.participantItem.content.color')};
`

export const Time = styled(Text)`
  color: ${getColor('chat.participantItem.time.color')};
`
