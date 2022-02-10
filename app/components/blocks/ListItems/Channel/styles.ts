import { themeGet } from '@styled-system/theme-get'
import styled, { css } from 'styled-components/native'
import { padding, PaddingProps, styleFn } from 'styled-system'

import { Text } from 'components/ui'

export type ContainerProps = PaddingProps

export const Container = styled.TouchableOpacity.attrs({
  activeOpacity: 0.75,
})<ContainerProps>`
  flex: 1;
  flex-direction: row;
  align-items: center;

  ${padding}
`

type TimeProps = {
  unread: boolean
}

const timeUnreadCss: styleFn = ({ unread }: TimeProps) =>
  unread &&
  css`
    color: ${themeGet('colors.chat.channelItem.time.unread.color')};
  `

export const Time = styled(Text)<TimeProps>`
  color: ${themeGet('colors.chat.channelItem.time.color')};

  ${timeUnreadCss}
`

type MessageProps = {
  unread: boolean
}

const messageUnreadCss: styleFn = ({ unread }) =>
  unread &&
  css`
    color: ${themeGet('colors.chat.channelItem.message.unread.color')};
  `

export const Message = styled(Text)<MessageProps>`
  color: ${themeGet('colors.chat.channelItem.message.color')};

  ${messageUnreadCss}
`
