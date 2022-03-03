import React, { memo } from 'react'
import { pick } from '@styled-system/props'

import ThreeDots from 'assets/images/threeDots.svg'

import { arePropsEqual } from 'services/data'

import Utils from 'utils'

import UserImage from 'components/blocks/UserImage'
import { Column, Text } from 'components/ui'

import { Actions, Container, ContainerProps } from './styles'

type Props = ContainerProps & {
  item: Api.ChatParticipant
  showActions?: boolean
  onActions?: () => void
}

function ParticipantItem({ item, showActions = false, onActions, ...rest }: Props) {
  const { user } = item
  const nickname = Utils.User.getNickname(user)
  const statusMessage = user?.profile?.statusMessage
  const hasStatus = !!statusMessage

  return (
    <Container {...pick(rest)}>
      <UserImage
        image={user?.profile?.avatar?.medium?.url}
        label={nickname}
        labelColorString={user?.id}
        size={50}
      />

      <Column ml={5} py={5} justifyCenter stretch>
        <Column height="50px" justifyCenter>
          <Text fontSize={2} numberOfLines={1} semiBold>
            {nickname}
          </Text>

          {hasStatus && (
            <Text color="textDescription" mt={1} numberOfLines={1}>
              {statusMessage}
            </Text>
          )}
        </Column>
      </Column>

      {showActions && (
        <Actions ml={3} onPress={onActions}>
          <ThreeDots fill="textDescription" />
        </Actions>
      )}
    </Container>
  )
}

export default memo(ParticipantItem, arePropsEqual<Props>(['onActions']))
