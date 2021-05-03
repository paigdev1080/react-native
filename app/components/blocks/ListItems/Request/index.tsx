import React, { useMemo } from 'react'
import { DateTime } from 'luxon'
import { WidthProps } from 'styled-system'

import { useApp } from 'services/app'

import Utils from 'utils'

import { UserImage } from 'components/blocks'
import { Column, Text } from 'components/ui'

import { Container } from './styles'

type Props = WidthProps & {
  request: Api.Request
  onPress?: () => void
}

function RequestListItem({ request, onPress }: Props) {
  const { viewer } = useApp()

  const { address, nickname, user } = useMemo(() => {
    const incoming = request.fromUserId === viewer?.id
    const internalUser = incoming ? request.fromUser : request.toUser
    const internalNickname = Utils.User.getNickname(internalUser)

    return {
      address: '131dasf f;lsadjf;askjf;alsdjf;aj', // incoming ? request.fromAddress : request.toAddress,
      nickname: internalNickname,
      user: internalUser,
    }
  }, [request, viewer])

  return (
    <Container px={5} onPress={onPress}>
      <UserImage label={nickname} size={50} />
      <Column ml={4} stretch>
        <Text fontSize={2} numberOfLines={1} medium>
          {nickname}
        </Text>
        {!!address && (
          <Text color="textDescription" ellipsizeMode="head" mt={1} numberOfLines={1}>
            {address}
          </Text>
        )}
      </Column>
      <Column ml={3} alignEnd noShrink>
        <Text fontSize={2} numberOfLines={1} medium>
          {nickname}
        </Text>
        <Text color="textDescription" mt={1} numberOfLines={1}>
          {DateTime.fromISO(request.createdAt).toLocaleString(DateTime.DATETIME_SHORT)}
        </Text>
      </Column>
    </Container>
  )
}

RequestListItem.defaultProps = {
  onPress: undefined,
}

export default RequestListItem
