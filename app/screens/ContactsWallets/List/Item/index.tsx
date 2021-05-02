import React from 'react'

import Utils from 'utils'

import { UserImage } from 'components/blocks'
import { Row } from 'components/ui'

import { Container, Description, Details, Title } from './styles'

type Props = {
  contact: Api.Contact
  onPress?: () => void
}

function ContactsWalletsScreenListItem({ contact, onPress }: Props) {
  const hasStatus = !!contact.user.profile.statusMessage
  const nickname = Utils.User.getNickname(contact.user)

  return (
    <Container px={5} onPress={onPress}>
      <UserImage label={nickname} labelColorString={nickname} size={50} />

      <Details hasStatus={hasStatus} ml={4}>
        <Row alignCenter>
          <Title fontSize={2} numberOfLines={1} bold>
            {nickname}
          </Title>
          {/* <ActivityIndicator ml={2} online /> */}
        </Row>

        {hasStatus && (
          <Description numberOfLines={1}>{contact.user.profile.statusMessage}</Description>
        )}
      </Details>
    </Container>
  )
}

ContactsWalletsScreenListItem.defaultProps = {
  onPress: undefined,
}

export default ContactsWalletsScreenListItem
