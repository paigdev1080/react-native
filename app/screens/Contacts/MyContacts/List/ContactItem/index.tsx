import React from 'react'

import Utils from 'utils'

import { UserImage } from 'components/blocks'

import { Container, Description, Details, Title } from './styles'

type Props = {
  contact: Api.Contact
  first: boolean
}

function ContactItem({ contact, first }: Props) {
  const hasStatus = !!contact.user.profile.statusMessage
  const nickname = Utils.User.getNickname(contact.user)

  return (
    <Container first={first} px={6}>
      <UserImage label={nickname} labelColorString={nickname} size={50} />

      <Details hasStatus={hasStatus} ml={4}>
        <Title fontSize={2} numberOfLines={1} bold>
          {contact.user.login}
        </Title>

        {hasStatus && (
          <Description numberOfLines={1}>{contact.user.profile.statusMessage}</Description>
        )}
      </Details>
    </Container>
  )
}

export default ContactItem
