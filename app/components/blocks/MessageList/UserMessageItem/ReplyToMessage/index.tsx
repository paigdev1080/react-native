import React, { useMemo } from 'react'
import { pick } from '@styled-system/props'

import { ChatAttachmentKind } from 'constants/enums'

import { useAttachmentContent } from 'services/data'
import t from 'services/i18n'

import Utils from 'utils'

import { Column, Image, Row, Text } from 'components/ui'

import { VerticalLine } from './styles'

type Props = React.ComponentProps<typeof Row> & {
  message: Api.ChatMessage
}

// TODO: rename and remove hacks and copypaste when proper design is ready
function ReplyToMessage({ message, ...rest }: Props) {
  const attachment = message?.attachments[0]
  const content = useAttachmentContent(attachment)

  const contentPreview = useMemo(() => {
    if (attachment?.kind !== ChatAttachmentKind.Image) {
      return null
    }

    return <Image borderRadius={1} image={content} mr={3} size={34} />
  }, [content, attachment])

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
  }, [attachment, message?.content])

  return (
    <Row {...pick(rest)} minHeight="34px" pl={3}>
      <VerticalLine />

      {contentPreview}

      <Column justifyBetween>
        <Text color="genericControlSecondary" fontSize={0} numberOfLines={1}>
          {Utils.User.getNickname(message.user)}
        </Text>

        <Text fontSize={0} numberOfLines={1}>
          {contentDescription}
        </Text>
      </Column>
    </Row>
  )
}

export default ReplyToMessage
