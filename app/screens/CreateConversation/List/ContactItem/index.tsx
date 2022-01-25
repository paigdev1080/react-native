import React, { useCallback } from 'react'
import { View } from 'react-native'

import { chevronRightIcon, doneIcon } from 'assets/images'

import { UserImage } from 'components/blocks'
import { Checkbox, Icon, Text } from 'components/ui'

import { Container, Details } from './styles'

type Props = {
  contact: Api.Contact
  selectable: boolean
  selected: boolean
  onToggleSelection: (contactId: string, selected: boolean) => void
  onPress: (contactId: string) => void
}

function ContactItem({ contact, selected, selectable, onPress, onToggleSelection }: Props) {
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
    <Container onPress={handlePress}>
      {(selected && (
        <View style={{ position: 'relative' }}>
          <UserImage
            image={contact.user.profile?.avatar?.medium?.url}
            label={contact.user.login}
            labelColorString={contact.user.id}
            size={50}
          />
          <Icon glyph={doneIcon} size={17} style={{ position: 'absolute', right: 0, bottom: 0 }} />
        </View>
      )) || (
        <UserImage
          image={contact.user.profile?.avatar?.medium?.url}
          label={contact.user.login}
          labelColorString={contact.user.id}
          size={50}
        />
      )}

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
