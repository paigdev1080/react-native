import React, { useCallback, useRef, useState } from 'react'

import { Row } from 'components/ui'

import { ActionButton, ActionButtonIconWrapper, Container, SendIcon, TextInput } from './styles'

type Props = {
  onSendText?: (text: string) => void
}

// TODO: localize
function ChatControls({ onSendText }: Props) {
  const textInputRef = useRef(null)
  const [text, setText] = useState<string | undefined>(undefined)

  const handleAction = useCallback(() => {
    if (!text) return

    onSendText?.(text)
    setText(undefined)
  }, [text, onSendText])

  return (
    <Container>
      <Row pl={6} py={4}>
        <TextInput
          placeholder="Type Something"
          ref={textInputRef}
          value={text}
          onChangeText={setText}
        />
        <ActionButton pr={6} onPress={handleAction}>
          <ActionButtonIconWrapper>
            <SendIcon />
          </ActionButtonIconWrapper>
        </ActionButton>
      </Row>
    </Container>
  )
}

ChatControls.defaultProps = {
  onSendText: undefined,
}

export default ChatControls
