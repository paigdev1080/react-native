import React, { useMemo } from 'react'

import { crossSmallIcon, replyArrowIcon } from 'assets/images'

import { ChatAttachmentKind } from 'constants/enums'

import { useAttachmentContent } from 'services/data'
import t from 'services/i18n'

import Utils from 'utils'

import { Column, Icon, Image, Row, Text } from 'components/ui'

import { CancelButton } from './styles'

type Props = {
  attachment?: App.ChatAttachment
  borderTop?: boolean
  message: Api.ChatMessage
  onCancel?: () => void
}

function MessageReplyPreview({ attachment, borderTop, message, onCancel }: Props) {
  const content = useAttachmentContent(attachment)

  const contentPreview = useMemo(() => {
    if (attachment?.kind !== ChatAttachmentKind.Image) {
      return null
    }

    return <Image borderRadius="17px" image={content} mr={3} size={34} />
  }, [attachment, content])

  const contentDescription = useMemo(() => {
    switch (attachment?.kind) {
      case ChatAttachmentKind.Audio:
        return t('data.messageKindPreview.audio')
      case ChatAttachmentKind.Image:
        return t('data.messageKindPreview.photo')
      case ChatAttachmentKind.Video:
        return t('data.messageKindPreview.video')
      default:
        return message?.content
    }
  }, [attachment, message])

  return (
    <Row borderTop={borderTop} height={50} px={5} alignCenter>
      <Row alignCenter stretch>
        <Icon glyph={replyArrowIcon} mr={5} size={20} />

        {contentPreview}

        <Column stretch>
          <Text color="genericControlSecondary" numberOfLines={1}>
            {Utils.User.getNickname(message.user)}
          </Text>
          <Text color="textSecondary" fontSize={0} numberOfLines={1}>
            {contentDescription}
          </Text>
        </Column>
      </Row>

      <CancelButton onPress={onCancel}>
        <Icon glyph={crossSmallIcon} size={10} tintColor="textSecondary" />
      </CancelButton>
    </Row>
  )
}

export default MessageReplyPreview
