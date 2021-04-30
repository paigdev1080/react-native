import React, { useCallback } from 'react'

import { UserImage } from 'components/blocks'
import { Checkbox, Text } from 'components/ui'

import { Container, Details } from './styles'

type Props = {
  contact: Api.Contact
  selected: boolean
  onChange: (contactId: string, selected: boolean) => void
}

function ContactItem({ contact, selected, onChange }: Props) {
  const hasStatus = !!contact.user.profile.statusMessage

  const handlePress = useCallback(() => {
    onChange(contact.id, !selected)
  }, [contact, selected, onChange])

  const handleChange = useCallback(
    (nextSelected) => {
      onChange(contact.id, nextSelected)
    },
    [contact, onChange],
  )

  return (
    <Container px={5} onPress={handlePress}>
      <UserImage label={contact.user.login} labelColorString={contact.user.login} size={50} />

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

      <Checkbox value={selected} onChange={handleChange} />
    </Container>
  )
}

export default ContactItem
