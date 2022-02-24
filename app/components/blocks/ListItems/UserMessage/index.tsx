import React, { ComponentProps, memo, useMemo } from 'react'
import { pick } from '@styled-system/props'

import { ChatAttachmentKind } from 'constants/enums'

import { arePropsEqual } from 'services/data'

import Utils from 'utils'

import UserImage from 'components/blocks/UserImage'
import { Column, Row } from 'components/new/ui'

import AudioMessage from './Audio'
import ImageVideoMessage from './ImageVideo'
import TextMessage from './Text'

type Props = ComponentProps<typeof Row> & {
  sameUser?: boolean
  showAvatar?: boolean
  item: Api.ChatMessage
  onAttachmentPresent?: (attachment: App.ChatAttachment) => void
  onMessageActions?: (attachment?: App.ChatAttachment) => void
  onURLPresent?: (url: string) => void
}

function UserMessageItem({
  item,
  incoming = false,
  sameUser = false,
  extended = false,
  onAttachmentPresent,
  onMessageActions,
  onURLPresent,
  ...rest
}: Props) {
  const nickname = item.user ? Utils.User.getNickname(item.user) : ''

  const content = useMemo(() => {
    if (item.content) {
      return (
        <TextMessage
          extended={extended}
          incoming={incoming}
          message={item}
          onLongPress={onMessageActions}
          onURLPress={onURLPresent}
        />
      )
    }

    const attachment = item.attachments?.[0]

    switch (attachment?.kind) {
      case ChatAttachmentKind.Image:
      case ChatAttachmentKind.Video:
        return (
          <ImageVideoMessage
            extended={extended}
            incoming={incoming}
            message={item}
            onAttachmentLongPress={onMessageActions}
            onAttachmentPress={onAttachmentPresent}
            onLongPress={onMessageActions}
          />
        )
      case ChatAttachmentKind.Audio:
        return (
          <AudioMessage
            extended={extended}
            incoming={incoming}
            message={item}
            onLongPress={onMessageActions}
          />
        )
      default:
        return null
    }
  }, [item, incoming, extended, onURLPresent, onMessageActions, onAttachmentPresent])

  return (
    <Row {...pick(rest)}>
      {incoming && extended && (
        <Column invisible={sameUser} justifyEnd>
          <UserImage
            image={item.user?.profile?.avatar?.medium?.url}
            label={nickname}
            labelColorString={item.userId}
            mr={2}
            size={32}
          />
        </Column>
      )}

      <Row justifyEnd={!incoming} stretch>
        {content}
      </Row>
    </Row>
  )
}

export default memo(
  UserMessageItem,
  arePropsEqual<Props>(['onAttachmentPresent', 'onMessageActions', 'onURLPresent']),
)
