import React, { useCallback } from 'react'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'

import { ContactsScreen } from 'screens'

import { TitledHeader } from 'components/headers'

const Stack = createStackNavigator()

function ContactsNavigator() {
  const navigation = useNavigation()

  const handleSearchUser = useCallback(() => {
    navigation.navigate(Routes.UserSearch)
  }, [navigation])

  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: (props) => <TitledHeader {...props} colorless />,
      }}
    >
      <Stack.Screen
        name={Routes.Contacts}
        options={{
          title: t('screen.contacts.title'),
        }}
      >
        {(props) => <ContactsScreen {...props} onSearchUser={handleSearchUser} />}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default ContactsNavigator
