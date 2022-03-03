import React, { ComponentProps, memo, useMemo } from 'react'
import { pick } from '@styled-system/props'

import { ChatMessageSystemKind } from 'constants/values'

import { arePropsEqual } from 'services/data'

import Utils from 'utils'

import { UserImage } from 'components/blocks'
import { Column, Row } from 'components/new/ui'

import { MessageMeta } from '../Elements'
import { RequestCryptoMessageType, SendCryptoMessageType } from './Types'

type Props = ComponentProps<typeof Row> & {
  extended?: boolean
  incoming?: boolean
  sameUser?: boolean
  item: Api.ChatMessage
  onAction?: () => void
}

function TransactionMessageItem({
  item,
  incoming = false,
  sameUser = false,
  extended = false,
  onAction,
  ...rest
}: Props) {
  const nickname = item.user ? Utils.User.getNickname(item.user) : ''

  const content = useMemo(() => {
    switch (item.systemKind) {
      case ChatMessageSystemKind.SendCrypto:
        return (
          <SendCryptoMessageType
            extended={extended}
            incoming={incoming}
            message={item}
            onAction={onAction}
          />
        )
      case ChatMessageSystemKind.RequestCrypto:
        return (
          <RequestCryptoMessageType
            extended={extended}
            incoming={incoming}
            message={item}
            onAction={onAction}
          />
        )
      default:
        return null
    }
  }, [item, incoming, extended, onAction])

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

export default memo(TransactionMessageItem, arePropsEqual<Props>(['onAction']))
