import React from 'react'

import { useApp } from 'services/app'

import { Column, Row } from 'components/ui'

import { Bubble, Content } from './styles'

type Props = {
  message: Api.ChatMessage
  nextMessage: Api.ChatMessage | null
  prevMessage: Api.ChatMessage | null
}

function UserMessageItem({ message, prevMessage, nextMessage }: Props) {
  const { viewer } = useApp()

  const sameUser = true
  const sameDate = true
  const incoming = message.userId !== viewer?.id

  return (
    <Row
      mb={sameDate ? (sameUser ? 2 : 3) : 0} // eslint-disable-line no-nested-ternary
      mx={5}
      pl={incoming ? 0 : 6}
      pr={incoming ? 6 : 0}
      stretch
    >
      <Column alignEnd={!incoming} alignStart={incoming} stretch>
        <Bubble incoming={incoming} px={3} py={4}>
          <Content fontSize={2} lineHeight={1}>
            {message.content}
          </Content>
        </Bubble>
      </Column>
    </Row>
  )
}

export default UserMessageItem
