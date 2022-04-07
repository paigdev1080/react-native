import React, { ComponentProps, memo, useMemo } from 'react'
import { pick } from '@styled-system/props'

import { ChatMessageSystemKind } from 'constants/values'

import { useScopedI18n } from 'services/i18n'

import Utils from 'utils'

import { Row } from 'components/new/ui'

import { Value } from './styles'

type Props = ComponentProps<typeof Row> & {
  item: Api.ChatMessage
}

function SystemMessageItem({ item, ...rest }: Props) {
  const s = useScopedI18n('block.listItems.systemMessage')

  const content = useMemo(() => {
    const nickname = item.user ? Utils.User.getNickname(item.user) : ''

    switch (item.systemKind) {
      case ChatMessageSystemKind.ParticipantJoined:
        return (
          <Value>
            <Value medium>{nickname}</Value> {s('phrase.participantJoined')}
          </Value>
        )
      case ChatMessageSystemKind.ParticipantLeft:
        return (
          <Value>
            <Value medium>{nickname}</Value> {s('phrase.participantLeft')}
          </Value>
        )
      case ChatMessageSystemKind.ParticipantExpelled:
        return (
          <Value>
            <Value medium>{nickname}</Value> {s('phrase.participantExpelled')}
          </Value>
        )
      default:
        return <Value>{item.content}</Value>
    }
  }, [item, s])

  return (
    <Row {...pick(rest)} justifyCenter>
      {content}
    </Row>
  )
}

export default memo(SystemMessageItem)
