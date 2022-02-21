import React, { memo } from 'react'

import isEmpty from 'lodash/isEmpty'

import { UserImage } from 'components/blocks'
import { Text } from 'components/ui'

import { SelectLabel, SelectRow, TextControl } from './styles'

type Props = {
  contacts?: Api.Contact[]
}

function SelectedContacts({ contacts }: Props) {
  return (
    <SelectRow borderRadius={3} py={!isEmpty(contacts) ? 2 : 0}>
      {(!isEmpty(contacts) &&
        contacts?.map((contact: any) => (
          <SelectLabel
            backgroundColor="backgroundAccent"
            borderRadius="15px"
            key={contact.user.login}
            mx={2}
            my={2}
          >
            <UserImage
              image={contact.user.profile?.avatar?.medium?.url}
              label={contact.user.login}
              labelColorString={contact.user.id}
              size={30}
            />
            <Text fontSize={0} numberOfLines={1} pl={3} pr={3}>
              {contact.user.login}
            </Text>
          </SelectLabel>
        ))) || (
        <TextControl
          autoCapitalize="none"
          autoCorrect={false}
          editable={false}
          height={46}
          pb={4}
          pl={4}
          placeholder="Add people"
          pt={4}
        />
      )}
    </SelectRow>
  )
}

export default memo(SelectedContacts)
