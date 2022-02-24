import React, { ComponentProps, memo, useMemo } from 'react'
import { pick } from '@styled-system/props'

import { ChatMessageSystemKind } from 'constants/values'

import { useScopedI18n } from 'services/i18n'

import Utils from 'utils'

import { Row } from 'components/new/ui'
import { Text } from 'components/ui'

type Props = ComponentProps<typeof Row> & {
  item: Api.ChatMessage
}

function SystemMessageItem({ item, ...rest }: Props) {
  const s = useScopedI18n('block.listItems.systemMessage')

  const content = useMemo(() => {
    const nickname = item.user ? Utils.User.getNickname(item.user) : ''

    switch (item.systemKind) {
      case ChatMessageSystemKind.ParticipantJoined:
        return s('phrase.participantJoined', { nickname })
      case ChatMessageSystemKind.ParticipantLeft:
        return s('phrase.participantLeft', { nickname })
      default:
        return item.content
    }
  }, [item, s])

  return (
    <Row {...pick(rest)} justifyCenter>
      <Text color="textClue" fontSize={0} alignCenter medium>
        {content}
      </Text>
    </Row>
  )
}

export default memo(SystemMessageItem)
