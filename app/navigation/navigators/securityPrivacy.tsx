import React, { useCallback } from 'react'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'

import { BlockedScreen, PrivacyScreen } from 'screens'

import { MainHeader } from 'components/new/headers'

const Stack = createStackNavigator()

function SecurityPrivacyNavigator() {
  const navigation = useNavigation<any>()

  const handlePrivacyChangePin = useCallback(() => {
    navigation.navigate(Routes.ChangePINNavigator)
  }, [navigation])

  const handlePrivacyBlocked = useCallback(() => {
    navigation.navigate(Routes.SecurityPrivacyBlocked)
  }, [navigation])

  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: (props) => <MainHeader {...props} />,
      }}
    >
      <Stack.Screen
        name={Routes.SecurityPrivacyRoot}
        options={{
          title: t('screen.privacy.title'),
        }}
      >
        {(props) => (
          <PrivacyScreen
            {...props}
            onChangePIN={handlePrivacyChangePin}
            onOpenBlocked={handlePrivacyBlocked}
          />
        )}
      </Stack.Screen>
      <Stack.Screen
        component={BlockedScreen}
        name={Routes.SecurityPrivacyBlocked}
        options={{
          title: t('screen.blocked.title'),
        }}
      />
    </Stack.Navigator>
  )
}

export default SecurityPrivacyNavigator
