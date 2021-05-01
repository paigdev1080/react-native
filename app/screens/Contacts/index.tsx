import React, { useEffect, useMemo } from 'react'
import { useNavigation } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'

import { searchIcon } from 'assets/images'

import { SectionControl } from 'components/blocks'
import { Column, HeaderButton, Icon } from 'components/ui'

import MyContacts from './MyContacts'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onSearchUser: () => void
}

enum Sections {
  User = 'user',
  All = 'all',
}

function ContactsScreen({ onSearchUser }: Props) {
  const navigation = useNavigation()

  // TODO: localize
  const sections = useMemo(
    () => [
      { value: Sections.User, label: 'My contacts' },
      {
        value: Sections.All,
        label: 'All',
      },
    ],
    [],
  )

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
      <SectionControl items={sections} />

      <MyContacts />
    </Column>
  )
}

export default ContactsScreen
