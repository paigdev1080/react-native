import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'

import { EditProfileScreen } from 'screens'

import { RichTextHeader } from 'components/headers'

const Stack = createStackNavigator()

function EditProfileNavigator() {
  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: (props) => <RichTextHeader {...props} />,
      }}
    >
      <Stack.Screen
        name={Routes.EditProfile}
        options={{
          title: t('screen.editProfile.title'),
        }}
      >
        {(props) => <EditProfileScreen {...props} />}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default EditProfileNavigator
