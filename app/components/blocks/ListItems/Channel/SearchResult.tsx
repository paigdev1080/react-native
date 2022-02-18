import React, { memo } from 'react'
import { pick } from '@styled-system/props'

import head from 'lodash/head'

import { ChatChannelKind } from 'constants/values'

import { useApp } from 'services/app'
import { arePropsEqual } from 'services/data'

import Utils from 'utils'

import { UserImage } from 'components/blocks'
import { Column, Text } from 'components/ui'

import { Container, ContainerProps } from './styles'

type Props = ContainerProps & {
  item: Api.ChatChannel
  onPress?: () => void
}

function ChannelSearchResultItem({ item, onPress, ...rest }: Props) {
  const { viewer } = useApp()

  const participants = viewer ? Utils.Chat.getOtherParticipants(item, viewer) : []
  const name = viewer ? Utils.Chat.getConversationName(item, viewer) : ''
  const user = head(participants)?.user
  const isGroupOrChannel =
    item.kind === ChatChannelKind.Group || item.kind === ChatChannelKind.Broadcast

  return (
    <Container {...pick(rest)} onPress={onPress}>
      {isGroupOrChannel ? (
        <UserImage
          image={item.avatar?.medium?.url}
          label={name}
          labelColorString={item.id}
          size={50}
        />
      ) : (
        <UserImage
          image={user?.profile?.avatar?.medium?.url}
          label={name}
          labelColorString={user?.id}
          size={50}
        />
      )}

      <Column ml={5} py={4} justifyCenter stretch>
        <Column height="50px" justifyCenter>
          <Text fontSize={2} lineHeight={3} numberOfLines={1} semiBold>
            {name}
          </Text>

          <Text color="list.item.description.color" fontSize={0} mt={2}>
            {participants.length} subscribers
          </Text>
        </Column>
      </Column>
    </Container>
  )
}

export default memo(
  ChannelSearchResultItem,
  arePropsEqual<Props>(['onPress']),
)
