import React, { useMemo } from 'react'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

// import { useApp } from 'services/app'
import { useSession } from 'services/store/session'
import { getColor, useTheme } from 'services/theme'

import AuthNavigator from './auth'
import EditProfileNavigator from './editProfile'
import MainNavigator from './main'
// import OnboardingNavigator from './onboarding'

const Stack = createStackNavigator<RootStackParamList>()

function RootNavigator() {
  const { authenticated } = useSession()
  // const { viewer } = useApp()
  const theme = useTheme()

  const routes = useMemo(() => {
    if (!authenticated) {
      return <Stack.Screen component={AuthNavigator} name={Routes.AuthNavigator} />
    }

    // if (viewer?.onboardingCompleted === false) {
    //   return <Stack.Screen component={OnboardingNavigator} name={Routes.OnboardingNavigator} />
    // }

    return <Stack.Screen component={MainNavigator} name={Routes.MainNavigator} />
  }, [authenticated])

  return (
    <Stack.Navigator
      headerMode="none"
      screenOptions={{
        cardStyle: {
          backgroundColor: getColor('background')({ theme }),
        },
      }}
    >
      {routes}

      <Stack.Screen component={EditProfileNavigator} name={Routes.EditProfileNavigator} />
    </Stack.Navigator>
  )
}

export default RootNavigator
