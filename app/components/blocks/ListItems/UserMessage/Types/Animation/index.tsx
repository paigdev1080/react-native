import React from 'react'

import { useAttachmentContent } from 'services/data'

import Utils from 'utils'

import { Column } from 'components/new/ui'
import { Text } from 'components/ui'

import { Container } from '../../Elements'
import { Image } from './styles'

type Props = {
  extended?: boolean
  incoming?: boolean
  message: Api.ChatMessage
  onLongPress?: () => void
}

function AnimationMessageType({ message, incoming, extended, onLongPress }: Props) {
  const attachment = message.attachments?.[0]
  const nickname = message.user ? Utils.User.getNickname(message.user) : ''
  const filename = useAttachmentContent(attachment)

  return (
    <Container onLongPress={() => onLongPress?.()}>
      {incoming && extended && (
        <Column pb={3}>
          <Text color="accent" fontSize={0} medium>
            {nickname}
          </Text>
        </Column>
      )}

      <Image source={{ uri: filename }} />
    </Container>
  )
}

export default AnimationMessageType
