import { TouchableOpacityProps } from 'react-native'
import { TouchableOpacity } from 'react-native-gesture-handler'
import styled, { css } from 'styled-components/native'
import { margin, MarginProps, padding, PaddingProps, styleFn } from 'styled-system'

import { getColor } from 'services/theme'

import { Text } from 'components/ui'

type ContainerProps = PaddingProps &
  TouchableOpacityProps & {
    first: boolean
  }

const containerFirstCss: styleFn = ({ first }) =>
  !first &&
  css`
    border-top-width: 1px;
    border-top-color: ${getColor('chat.conversationItem.separator.color')};
  `

export const Container = styled(TouchableOpacity).attrs({
  activeOpacity: 0.7,
  containerStyle: {
    flex: 1,
  },
})<ContainerProps>`
  flex: 1;
  flex-direction: row;
  align-items: center;

  ${padding};
  ${containerFirstCss};
`

const detailsHasMessageCss: styleFn = ({ hasMessage }) =>
  hasMessage
    ? css`
        justify-content: space-around;
      `
    : css`
        justify-content: center;
      `

type DetailsProps = MarginProps & {
  hasMessage: boolean
}

export const Details = styled.View<DetailsProps>`
  flex: 1;
  height: 50px;

  ${margin}
  ${detailsHasMessageCss}
`

type MessageProps = {
  unread: boolean
}

const messageUnreadCss: styleFn = ({ unread }) =>
  unread &&
  css`
    color: ${getColor('chat.conversationItem.message.unread.color')};
  `

export const Message = styled(Text)<MessageProps>`
  line-height: 21px;
  color: ${getColor('chat.conversationItem.message.color')};

  ${messageUnreadCss}
`

type TimeProps = {
  unread: boolean
}

const timeUnreadCss: styleFn = ({ unread }) =>
  unread &&
  css`
    color: ${getColor('chat.conversationItem.time.unread.color')};
  `

export const Time = styled(Text)<TimeProps>`
  color: ${getColor('chat.conversationItem.time.color')};

  ${timeUnreadCss}
`
