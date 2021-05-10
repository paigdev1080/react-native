import React, { useEffect } from 'react'
import { useNavigation } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'

import { searchIcon } from 'assets/images'

import { Column, HeaderButton, Icon } from 'components/ui'

import MyContacts from './MyContacts'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onContactPress: (contact: Api.Contact) => void
  onSearchUser: () => void
  onOpenConversation: (channel: Api.ChatChannel) => void
}

function ContactsScreen({ onSearchUser, onContactPress, onOpenConversation }: Props) {
  const navigation = useNavigation()

  useEffect(() => {
    navigation.setOptions({
      renderAccessory: ({ tintColor }) => (
        <HeaderButton onPress={onSearchUser}>
          <Icon glyph={searchIcon} size={17} tintColor={tintColor} />
        </HeaderButton>
      ),
    })
  }, [navigation, onSearchUser])

  return (
    <Column stretch>
      <MyContacts onContactPress={onContactPress} onOpenConversation={onOpenConversation} />
    </Column>
  )
}

export default ContactsScreen
