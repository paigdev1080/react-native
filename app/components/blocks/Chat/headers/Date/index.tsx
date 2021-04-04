import React from 'react'
import { DateTime } from 'luxon'

import { Text } from 'components/ui'

import { Container, Content, Line } from './styles'

type Props = {
  date?: DateTime
}

function ChatDateHeader({ date }: Props) {
  if (!date) return null

  return (
    <Container>
      <Line />
      <Content>
        <Text>{date.toRelative()}</Text>
      </Content>
      <Line />
    </Container>
  )
}

ChatDateHeader.defaultProps = {
  date: undefined,
}

export default ChatDateHeader
