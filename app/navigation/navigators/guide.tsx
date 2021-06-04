import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'

import Guide from 'screens/Guide'

import { GenericHeader } from 'components/headers'

const Stack = createStackNavigator()

function GuideNavigator() {
  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: (props) => <GenericHeader {...props} hideBackButton />,
      }}
    >
      <Stack.Screen
        name={Routes.Guide}
        options={{
          title: t('screen.appGuide.title'),
        }}
      >
        {Guide}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default GuideNavigator
