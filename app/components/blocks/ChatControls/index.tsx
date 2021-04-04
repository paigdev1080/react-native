import React from 'react'

import { Row } from 'components/ui'

import { ActionButton, ActionButtonIconWrapper, Container, SendIcon, TextInput } from './styles'

// TODO: localize
function ChatControls() {
  return (
    <Container>
      <Row pl={6} py={4}>
        <TextInput placeholder="Type Something" />
        <ActionButton pr={6}>
          <ActionButtonIconWrapper>
            <SendIcon />
          </ActionButtonIconWrapper>
        </ActionButton>
      </Row>
    </Container>
  )
}

export default ChatControls
