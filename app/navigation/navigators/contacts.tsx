import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'

import { ContactsScreen } from 'screens'

import { TitledHeader } from 'components/headers'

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
    </Stack.Navigator>
  )
}

export default ContactsNavigator
