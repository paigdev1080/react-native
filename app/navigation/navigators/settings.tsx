import React, { useCallback } from 'react'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'

import { SettingsScreen } from 'screens'

import { TitledHeader } from 'components/new/headers'

const Stack = createStackNavigator()

function SettingsNavigator() {
  const navigation = useNavigation()

  const renderTitledHeader = useCallback((props) => <TitledHeader {...props} />, [])

  const handleSettingsAbout = useCallback(() => {
    navigation.navigate(Routes.AboutNavigator)
  }, [navigation])

  const handleSettingsPrivacy = useCallback(() => {
    navigation.navigate(Routes.Privacy)
  }, [navigation])

  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: renderTitledHeader,
      }}
    >
      <Stack.Screen
        name={Routes.Settings}
        options={{
          title: t('screen.settings.title'),
        }}
      >
        {(props) => (
          <SettingsScreen
            {...props}
            onAbout={handleSettingsAbout}
            onPrivacy={handleSettingsPrivacy}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default SettingsNavigator
