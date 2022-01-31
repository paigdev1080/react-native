import React, { useMemo } from 'react'

import { crossSmallIcon, replyArrowIcon } from 'assets/images'

import { ChatAttachmentKind } from 'constants/enums'

import { useAttachmentContent } from 'services/data'

import { Column, Icon, Image, Row, Text } from 'components/ui'

import { CancelButton } from './styles'

type Props = {
  attachment?: App.ChatAttachment
  borderTop?: boolean
  message?: Api.ChatMessage
  onCancel?: () => void
}

function MessageReplyPreview({ attachment, borderTop, message, onCancel }: Props) {
  const content = useAttachmentContent(attachment)

  const contentPreview = useMemo(() => {
    if (
      attachment?.kind !== ChatAttachmentKind.Image &&
      attachment?.kind !== ChatAttachmentKind.Video &&
      !content
    ) {
      return null
    }

    return <Image image={content} ml={5} size={34} />
  }, [attachment, content])

  const contentDescription = useMemo(() => {
    switch (attachment?.kind) {
      case ChatAttachmentKind.Audio:
        return 'Voice message'
      case ChatAttachmentKind.Image:
        return 'Photo'
      case ChatAttachmentKind.Video:
        return 'Video'
      default:
        return message?.content
    }
  }, [attachment, message])

  return (
    <Row borderTop={borderTop} height={50} pl={5} alignCenter>
      <Row alignCenter stretch>
        <Icon glyph={replyArrowIcon} size={20} />
        {contentPreview}
        <Column ml={contentPreview ? 3 : 5} stretch>
          <Text color="genericControlSecondary" numberOfLines={1}>
            {message?.user.login}
          </Text>
          <Text color="textSecondary" fontSize={0} numberOfLines={1}>
            {contentDescription}
          </Text>
        </Column>
      </Row>
      <CancelButton pr={5} onPress={onCancel}>
        <Icon glyph={crossSmallIcon} size={10} tintColor="textSecondary" />
      </CancelButton>
    </Row>
  )
}

export default MessageReplyPreview
