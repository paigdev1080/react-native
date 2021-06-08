import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'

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
        {(props) => (
          <SafeAreaView backgroundColor="backgroundTertiary" bottom>
            <AppGuideScreen {...props} />
          </SafeAreaView>
        )}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default AppGuideNavigator
