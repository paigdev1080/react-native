import React, { ComponentProps, useMemo } from 'react'
import { pick } from '@styled-system/props'
import { DateTime } from 'luxon'

import DoubleTickIcon from 'assets/images/doubleTick.svg'
import TickIcon from 'assets/images/tick.svg'

import { useScopedI18n } from 'services/i18n'

import { Row } from 'components/new/ui'
import { Text } from 'components/ui'

type Props = ComponentProps<typeof Row> & {
  message?: Api.ChatMessage
  incoming?: boolean
}

function MessageMeta({ message, incoming, ...rest }: Props) {
  const s = useScopedI18n('block.listItems.userMessage')

  const readStatus = useMemo(() => {
    if (incoming || typeof message?.read !== 'boolean') return null

    if (message.read) {
      return <DoubleTickIcon fill="accent" ml={2} />
    }

    return <TickIcon fill="accent" ml={2} />
  }, [incoming, message?.read])

  return (
    <Row {...pick(rest)} alignCenter>
      {!!message?.edited && !incoming && (
        <Text color="textClue" fontSize={0} mr={2}>
          {s('phrase.edited')}
        </Text>
      )}

      <Text color="textClue" fontSize={0}>
        {message ? DateTime.fromISO(message.createdAt).toLocaleString(DateTime.TIME_SIMPLE) : ' '}
      </Text>

      {readStatus}

      {!!message?.edited && incoming && (
        <Text color="textClue" fontSize={0} ml={2}>
          {s('phrase.edited')}
        </Text>
      )}
    </Row>
  )
}

export default MessageMeta
