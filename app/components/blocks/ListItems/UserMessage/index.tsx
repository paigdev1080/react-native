import React, { ComponentProps, memo, useMemo } from 'react'
import { pick } from '@styled-system/props'

import { ChatAttachmentKind } from 'constants/enums'

import { arePropsEqual } from 'services/data'

import Utils from 'utils'

import UserImage from 'components/blocks/UserImage'
import { Column, Row } from 'components/new/ui'

import { MessageMeta } from '../Elements'
import {
  AnimationMessageType,
  AudioMessageType,
  ImageVideoMessageType,
  TextMessageType,
} from './Types'

type Props = ComponentProps<typeof Row> & {
  extended?: boolean
  incoming?: boolean
  sameUser?: boolean
  item: Api.ChatMessage
  onAttachmentPresent?: (attachment: Api.ChatAttachment) => void
  onMessageActions?: (attachment?: Api.ChatAttachment) => void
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
        <TextMessageType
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
          <ImageVideoMessageType
            extended={extended}
            incoming={incoming}
            message={item}
            onAttachmentLongPress={onMessageActions}
            onAttachmentPress={onAttachmentPresent}
            onLongPress={() => {
              onMessageActions?.(attachment)
            }}
          />
        )
      case ChatAttachmentKind.Animation:
        return (
          <AnimationMessageType
            extended={extended}
            incoming={incoming}
            message={item}
            onLongPress={() => {
              onMessageActions?.(attachment)
            }}
          />
        )
      case ChatAttachmentKind.Audio:
        return (
          <AudioMessageType
            extended={extended}
            incoming={incoming}
            message={item}
            onLongPress={() => {
              onMessageActions?.(attachment)
            }}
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

          <MessageMeta mt={2} />
        </Column>
      )}

      <Column alignEnd={!incoming} alignStart={incoming} stretch>
        {content}

        <MessageMeta incoming={incoming} message={item} mt={2} />
      </Column>
    </Row>
  )
}

export default memo(
  UserMessageItem,
  arePropsEqual<Props>(['onAttachmentPresent', 'onMessageActions', 'onURLPresent']),
)
