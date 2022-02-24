import React, { useMemo } from 'react'

import Utils from 'utils'

import { Column, Row } from 'components/new/ui'
import { Text } from 'components/ui'

import { Bubble } from '../styles'
import Cell from './Cell'

type Props = {
  extended?: boolean
  incoming?: boolean
  message: Api.ChatMessage
}

const LARGE_PHOTO_RATIO = 223 / 150
const SMALL_PHOTO_RATIO = 110 / 70

function ImageVideoMessage({ message, incoming, extended }: Props) {
  const nickname = message.user ? Utils.User.getNickname(message.user) : ''

  const content = useMemo(() => {
    if (message.attachments.length === 1) {
      return <Cell attachment={message.attachments[0]} ratio={LARGE_PHOTO_RATIO} />
    }
    if (message.attachments.length === 2) {
      return (
        <Row>
          <Cell attachment={message.attachments[0]} ratio={SMALL_PHOTO_RATIO} stretch />
          <Cell attachment={message.attachments[1]} ml={1} ratio={SMALL_PHOTO_RATIO} stretch />
        </Row>
      )
    }
    if (message.attachments.length === 3) {
      return (
        <Column>
          <Cell attachment={message.attachments[0]} ratio={LARGE_PHOTO_RATIO} />

          <Row mt={1}>
            <Cell attachment={message.attachments[1]} ratio={SMALL_PHOTO_RATIO} stretch />
            <Cell attachment={message.attachments[2]} ml={1} ratio={SMALL_PHOTO_RATIO} stretch />
          </Row>
        </Column>
      )
    }
    if (message.attachments.length >= 4) {
      // TODO: Handle more than 4 attachments
      return (
        <Column>
          <Row>
            <Cell attachment={message.attachments[0]} ratio={SMALL_PHOTO_RATIO} stretch />
            <Cell attachment={message.attachments[1]} ml={1} ratio={SMALL_PHOTO_RATIO} stretch />
          </Row>

          <Row mt={1}>
            <Cell attachment={message.attachments[2]} ratio={SMALL_PHOTO_RATIO} stretch />
            <Cell attachment={message.attachments[3]} ml={1} ratio={SMALL_PHOTO_RATIO} stretch />
          </Row>
        </Column>
      )
    }

    return null
  }, [message.attachments])

  return (
    <Bubble incoming={incoming} stretch>
      {incoming && extended && (
        <Column p={3}>
          <Text color="accent" fontSize={0} medium>
            {nickname}
          </Text>
        </Column>
      )}

      <Column p={1} pt={0}>
        {content}
      </Column>
    </Bubble>
  )
}

export default ImageVideoMessage
