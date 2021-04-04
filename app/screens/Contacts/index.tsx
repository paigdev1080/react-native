import React, { useEffect, useMemo } from 'react'
import { useNavigation } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'

import { searchIcon } from 'assets/images'

import { SectionControl } from 'components/blocks'
import { Column, HeaderButton, Icon, ScreenShadowContainer, Text } from 'components/ui'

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

  useEffect(() => {
    navigation.setOptions({
      headerRightAccessory: (
        <HeaderButton>
          <Icon glyph={searchIcon} size={17} />
        </HeaderButton>
      ),
    })
  }, [navigation])

  return (
    <Column stretch>
      <SectionControl items={sections} />
      <ScreenShadowContainer p={5}>
        <Text fontSize={2} semiBold>
          Contacts
        </Text>
      </ScreenShadowContainer>
    </Column>
  )
}

export default ContactsScreen
