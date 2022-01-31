import React, { useMemo } from 'react'
import { pick } from '@styled-system/props'
import { MarginProps } from 'styled-system'

import { ChatAttachmentKind } from 'constants/enums'

import { useAttachmentContent } from 'services/data'

import { Image, Row, Text } from 'components/ui'

import { VerticalLine } from './styles'

type Props = MarginProps & {
  message?: Api.ChatMessage
}

// TODO: rename and remove hacks and copypaste when proper design is ready
function ReplyToMessage({ message, ...rest }: Props) {
  const content = useAttachmentContent(message?.attachments[0])

  const contentPreview = useMemo(() => {
    const attachment = message?.attachments[0]
    if (!attachment) return null

    if (
      attachment.kind !== ChatAttachmentKind.Image &&
      attachment.kind !== ChatAttachmentKind.Video &&
      !content
    ) {
      return null
    }

    return <Image image={content} size={72} />
  }, [content, message])

  const messageContent = useMemo(() => {
    // TODO: hotfix for stupidity
    if (
      message?.content === '📷 Image' ||
      message?.content === '📹 Video' ||
      message?.content === '🎤 Audio'
    ) {
      return null
    }

    return message?.content
  }, [message])

  if (!messageContent && !contentPreview) return null

  return (
    <Row {...pick(rest)} pl={3}>
      <VerticalLine />
      {contentPreview}
      {!!messageContent && <Text>{messageContent}</Text>}
    </Row>
  )
}

export default ReplyToMessage
