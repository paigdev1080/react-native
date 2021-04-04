import React from 'react'
import { StackScreenProps } from '@react-navigation/stack'

import { ScreenShadowContainer, Text } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string>

function ContactsScreen(props: Props) {
  return (
    <ScreenShadowContainer p={5}>
      <Text fontSize={2} semiBold>
        Contacts
      </Text>
    </ScreenShadowContainer>
  )
}

export default ContactsScreen
