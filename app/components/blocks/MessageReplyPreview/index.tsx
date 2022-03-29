import React, { useMemo } from 'react'

import { crossSmallIcon, replyArrowIcon } from 'assets/images'

import { ChatAttachmentKind } from 'constants/enums'

import { useAttachmentContent } from 'services/data'
import t from 'services/i18n'

import Utils from 'utils'

import { Column, Icon, Image, Row, Text } from 'components/ui'

import { CancelButton } from './styles'

type Props = {
  attachment?: Api.ChatAttachment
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

    return <Image borderRadius={5} image={content} mr={3} size={34} />
  }, [attachment, content])

  const contentDescription = useMemo(() => {
    switch (attachment?.kind) {
      case ChatAttachmentKind.Audio:
        return t('data.messagePreview.audio')
      case ChatAttachmentKind.Image:
        return t('data.messagePreview.photo')
      case ChatAttachmentKind.Video:
        return t('data.messagePreview.video')
      case ChatAttachmentKind.Animation:
        return t('data.messagePreview.animation')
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
          {!!contentDescription && (
            <Text color="textSecondary" fontSize={0} numberOfLines={1}>
              {contentDescription}
            </Text>
          )}
        </Column>
      </Row>

      <CancelButton onPress={onCancel}>
        <Icon glyph={crossSmallIcon} size={10} tintColor="textSecondary" />
      </CancelButton>
    </Row>
  )
}

export default MessageReplyPreview
