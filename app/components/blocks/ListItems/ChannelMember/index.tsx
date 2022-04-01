import React from 'react'

import ThreeDotsImage from 'assets/images/threeDots.svg'

import Utils from 'utils'

import { UserImage } from 'components/blocks'
import { Row, Text } from 'components/ui'

import { ActionButton, Container } from './styles'

type Props = {
  selectionDisabled?: boolean
  user?: Api.ChatUser
  onActions?: () => void
  onSelect?: () => void
}

function ChannelMemberListItem({ selectionDisabled, user, onActions, onSelect }: Props) {
  const name = Utils.User.getNickname(user)

  return (
    <Container disabled={selectionDisabled} onPress={onSelect}>
      <Row alignCenter stretch>
        <UserImage
          image={user?.profile?.avatar?.medium?.url}
          label={name}
          labelColorString={user?.id}
          size={40}
        />
        <Text ml={4} medium>
          {name}
        </Text>
      </Row>
      <ActionButton onPress={onActions}>
        <ThreeDotsImage fill="text" />
      </ActionButton>
    </Container>
  )
}

export default ChannelMemberListItem
