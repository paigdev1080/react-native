import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'

import Utils from 'utils'

import { ContactsScreen, UserSearchScreen } from 'screens'

import { SearchHeader, TitledHeader } from 'components/headers'

const Stack = createStackNavigator()

function ContactsNavigator() {
  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: (props) => <TitledHeader {...props} />,
      }}
    >
      <Stack.Screen
        name={Routes.Contacts}
        options={{
          title: t('screen.contacts.title'),
        }}
      >
        {(props) => <ContactsScreen {...props} />}
      </Stack.Screen>

      <Stack.Screen
        name={Routes.UserSearch}
        options={{
          header: (props) => <SearchHeader {...props} formatValue={Utils.String.noSpaces} />,
        }}
      >
        {(props) => <UserSearchScreen {...props} />}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default ContactsNavigator
