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
  onURLPresent?: (url: string) => void
}

function UserMessageItem({
  item,
  incoming = false,
  sameUser = false,
  extended = false,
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
          onURLPress={onURLPresent}
        />
      )
    }

    const attachment = item.attachments?.[0]

    switch (attachment?.kind) {
      case ChatAttachmentKind.Image:
      case ChatAttachmentKind.Video:
        return <ImageVideoMessage extended={extended} incoming={incoming} message={item} />
      case ChatAttachmentKind.Audio:
        return <AudioMessage extended={extended} incoming={incoming} message={item} />
      default:
        return null
    }
  }, [item, incoming, extended, onURLPresent])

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

export default memo(UserMessageItem, arePropsEqual<Props>(['onURLPresent']))
