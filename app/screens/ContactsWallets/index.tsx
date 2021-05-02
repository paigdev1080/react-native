import React from 'react'
import { StackScreenProps } from '@react-navigation/stack'

import { Column } from 'components/ui'

import List from './List'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onContactSelect?: (contact: Api.Contact) => void
}

function ContactsWalletsScreen({ onContactSelect }: Props) {
  return (
    <Column>
      <List onItemPress={onContactSelect} />
    </Column>
  )
}

ContactsWalletsScreen.defaultProps = {
  onContactSelect: undefined,
}

export default ContactsWalletsScreen
