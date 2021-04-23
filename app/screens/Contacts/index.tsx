import React, { useCallback, useEffect, useMemo } from 'react'
import { useNavigation } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'

import { searchIcon } from 'assets/images'

import { Routes } from 'constants/navigation'

import { SectionControl } from 'components/blocks'
import { Column, HeaderButton, Icon, ScreenShadowContainer } from 'components/ui'

import MyContacts from './MyContacts'

type Props = StackScreenProps<Record<string, any | undefined>, string>

enum Sections {
  User = 'user',
  All = 'all',
}

function ContactsScreen(props: Props) {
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

  const handleSearch = useCallback(() => {
    navigation.navigate(Routes.UserSearch)
  }, [navigation])

  useEffect(() => {
    navigation.setOptions({
      headerRightAccessory: (
        <HeaderButton onPress={handleSearch}>
          <Icon glyph={searchIcon} size={17} />
        </HeaderButton>
      ),
    })
  }, [navigation, handleSearch])

  return (
    <Column stretch>
      <SectionControl items={sections} />

      <ScreenShadowContainer p={5}>
        <MyContacts />
      </ScreenShadowContainer>
    </Column>
  )
}

export default ContactsScreen
