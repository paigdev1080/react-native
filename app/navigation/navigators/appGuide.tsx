import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'

import { AppGuideScreen } from 'screens'

import { GenericHeader } from 'components/headers'

const Stack = createStackNavigator()

function AppGuideNavigator() {
  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: (props) => <GenericHeader {...props} hideBackButton />,
      }}
    >
      <Stack.Screen
        name={Routes.AppGuide}
        options={{
          title: t('screen.appGuide.title'),
        }}
      >
        {(props) => <AppGuideScreen {...props} />}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default AppGuideNavigator
