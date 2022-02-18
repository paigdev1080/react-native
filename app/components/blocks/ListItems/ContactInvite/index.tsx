import React, { memo } from 'react'
import { pick } from '@styled-system/props'

import { arePropsEqual } from 'services/data'

import Utils from 'utils'

import UserImage from 'components/blocks/UserImage'
import { Button, Column, Row, Text } from 'components/ui'

import { Container, ContainerProps } from './styles'

type Props = ContainerProps & {
  item: Api.Invite
  onAccept?: () => void
  onDecline?: () => void
}

function ContactInviteItem({ item, onAccept, onDecline, ...rest }: Props) {
  const user = item.invitedBy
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

      <Row ml={4}>
        <Button title="✓" onPress={onAccept} />
        <Button ml={3} title="✕" onPress={onDecline} />
      </Row>
    </Container>
  )
}

export default memo(
  ContactInviteItem,
  arePropsEqual<Props>(['onAccept', 'onDecline']),
)
