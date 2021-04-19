import styled, { css } from 'styled-components/native'
import { styleFn } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

import { MessageDirection } from '../utils'

const CONTENT_OFFSET = 80
export const USER_IMAGE_SIZE = 44

const containerIncomingCss: styleFn = ({ incoming }) =>
  incoming &&
  css`
    padding-right: ${CONTENT_OFFSET}px;
    padding-left: ${getSpace(6)}px;
  `

export const Container = styled.View<MessageDirection>`
  flex-direction: row;
  align-items: flex-end;
  padding-right: ${getSpace(6)}px;
  padding-left: ${CONTENT_OFFSET}px;

  ${containerIncomingCss}
`

const contentIncomingCss: styleFn = ({ incoming }) =>
  incoming &&
  css`
    align-items: flex-start;
  `

export const Content = styled.View<MessageDirection>`
  flex: 1;
  align-items: flex-end;

  ${contentIncomingCss}
`

const messageIncomingCss: styleFn = ({ incoming }) =>
  incoming &&
  css`
    background-color: ${getColor('chat.item.text.messageBackground.incoming')};
  `

export const Message = styled.View<MessageDirection>`
  min-height: 44px;
  min-width: 44px;
  padding: ${getSpace(4)}px ${getSpace(3)}px;
  border-radius: ${getSpace(3)}px;
  background-color: ${getColor('chat.item.text.messageBackground.default')};

  ${messageIncomingCss}
`
