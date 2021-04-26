import React from 'react'

import { Button, Text } from 'components/ui'

import { Avatar, Container, Details } from './styles'

type Props = {
  contact: Api.Contact
}

function ContactItem({ contact }: Props) {
  const hasStatus = !!contact.user.profile.statusMessage

  return (
    <Container px={5}>
      <Avatar />

      <Details hasStatus={hasStatus} ml={4}>
        <Text fontSize={2} numberOfLines={1} bold>
          {contact.user.login}
        </Text>

        {hasStatus && (
          <Text color="textDescription" numberOfLines={1}>
            {contact.user.profile.statusMessage}
          </Text>
        )}
      </Details>

      <Button title="Chat" onPress={() => {}} />
    </Container>
  )
}

export default ContactItem
