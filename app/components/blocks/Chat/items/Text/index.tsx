import React from 'react'
import { DateTime } from 'luxon'

import Utils from 'utils'

import UserImage from 'components/blocks/UserImage'
import { Text } from 'components/ui'

import { Container, Content, Message, USER_IMAGE_SIZE } from './styles'

import { MessageDirection } from '../utils'

type Props = MessageDirection & {
  message?: any
  showDate?: boolean
  showUserImage?: boolean
}

function ChatTextItem({ incoming, message, showDate, showUserImage }: Props) {
  return (
    <Container incoming={incoming}>
      {incoming && showUserImage && (
        <UserImage
          label={Utils.User.formatFullName(message?.user)}
          labelColorString={message?.userId}
          mr={3}
          size={USER_IMAGE_SIZE}
        />
      )}
      <Content incoming={incoming}>
        <Message incoming={incoming}>
          <Text>{message?.message}</Text>
          {/* TEMP */}
          <Text>{message?.insertedAt?.toLocaleString(DateTime.DATETIME_MED_WITH_SECONDS)}</Text>
          {/* -- */}
        </Message>
        {showDate && (
          <Text>{message?.insertedAt?.toLocaleString(DateTime.DATETIME_MED_WITH_SECONDS)}</Text>
        )}
      </Content>
    </Container>
  )
}

ChatTextItem.defaultProps = {
  message: undefined,
  showDate: false,
  showUserImage: false,
}

export default ChatTextItem
