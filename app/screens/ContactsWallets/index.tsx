import React from 'react'
import { StackScreenProps } from '@react-navigation/stack'

import { Column, Text } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string>

function ContactsWalletsScreen(props: Props) {
  return (
    <Column>
      <Text>Contacts Wallets</Text>
    </Column>
  )
}

export default ContactsWalletsScreen
