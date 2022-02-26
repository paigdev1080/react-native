import React, { ComponentProps, useMemo } from 'react'
import { pick } from '@styled-system/props'

import { ChatAttachmentKind } from 'constants/enums'

import { useAttachmentContent } from 'services/data'
import t from 'services/i18n'

import Utils from 'utils'

import { Column, Row } from 'components/new/ui'
import { Image, Text } from 'components/ui'

import { VerticalLine } from './styles'

type Props = ComponentProps<typeof Row> & {
  incoming?: boolean
  message: Api.ChatMessage
}

function RepliedMessage({ message, incoming = false, ...rest }: Props) {
  const attachment = message.attachments?.[0]
  const kind = attachment?.kind || ''
  const content = message?.content || ''
  const filepath = useAttachmentContent(attachment)
  const nickname = message.user ? Utils.User.getNickname(message.user) : ''

  const preview = useMemo(() => {
    if (kind === ChatAttachmentKind.Image) {
      return <Image borderRadius={2} image={filepath} mr={3} size={40} />
    }

    return null
  }, [kind, filepath])

  const description = useMemo(() => {
    switch (kind) {
      case ChatAttachmentKind.Audio:
        return t('data.messagePreview.audio')
      case ChatAttachmentKind.Image:
        return t('data.messagePreview.photo')
      case ChatAttachmentKind.Video:
        return t('data.messagePreview.video')
      case ChatAttachmentKind.Animation:
        return t('data.messagePreview.animation')
      default:
        return content
    }
  }, [kind, content])

  return (
    <Row {...pick(rest)} minHeight="32px" pl={3} alignCenter>
      <VerticalLine incoming={incoming} />

      {preview}

      <Column height="32px" justifyBetween>
        <Text color={incoming ? 'accent' : 'textContrast'} fontSize={0} numberOfLines={1} medium>
          {nickname}
        </Text>
        <Text color={incoming ? 'text' : 'textContrast'} fontSize={0} numberOfLines={1}>
          {description}
        </Text>
      </Column>
    </Row>
  )
}

export default RepliedMessage
