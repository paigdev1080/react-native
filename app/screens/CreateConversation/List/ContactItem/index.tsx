import React, { useCallback } from 'react'
import { pick } from '@styled-system/props'

import { UserImage } from 'components/blocks'
import { Checkbox, Text } from 'components/ui'

import { Container, ContainerProps, Details } from './styles'

type Props = ContainerProps & {
  contact: Api.Contact
  selectable: boolean
  selected: boolean
  onToggleSelection: (contactId: string, selected: boolean) => void
  onPress: (contactId: string) => void
}

function ContactItem({
  contact,
  selected,
  selectable,
  onPress,
  onToggleSelection,
  ...rest
}: Props) {
  const hasStatus = !!contact.user.profile.statusMessage

  const handlePress = useCallback(() => {
    if (selectable) {
      onToggleSelection(contact.user.id, !selected)
    } else {
      onPress(contact.user.id)
    }
  }, [contact, selected, selectable, onToggleSelection, onPress])

  const handleChange = useCallback(
    (nextSelected) => {
      onToggleSelection(contact.user.id, nextSelected)
    },
    [contact, onToggleSelection],
  )

  return (
    <Container {...pick(rest)} onPress={handlePress}>
      <UserImage
        image={contact.user.profile?.avatar?.medium?.url}
        label={contact.user.login}
        labelColorString={contact.user.id}
        size={50}
      />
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
      {selectable && <Checkbox value={selected} onChange={handleChange} />}
    </Container>
  )
}

export default ContactItem
