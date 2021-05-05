import React from 'react'

import { communicationPanelChatIcon } from 'assets/images'

import { Text } from 'components/ui'

import { Container, Method, MethodIcon, MethodIconContainer } from './styles'

type Props = {
  onChat: () => void
}

function CommunicationPanel({ onChat }: Props) {
  return (
    <Container shadow="card">
      <Method onPress={onChat}>
        <MethodIconContainer>
          <MethodIcon glyph={communicationPanelChatIcon} size={17} />
        </MethodIconContainer>

        <Text mt={2} numberOfLines={1}>
          Message
        </Text>
      </Method>
    </Container>
  )
}

export default CommunicationPanel
