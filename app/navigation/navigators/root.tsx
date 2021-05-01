import React, { useCallback, useMemo } from 'react'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

// import { useApp } from 'services/app'
import { useSession } from 'services/store/session'

import { UserSearchScreen } from 'screens'

// import OnboardingNavigator from './onboarding'
import { UtilityHeader } from 'components/headers'

import AuthNavigator from './auth'
import EditProfileNavigator from './editProfile'
import MainNavigator from './main'

const Stack = createStackNavigator()

function RootNavigator() {
  const { authenticated } = useSession()
  // const { viewer } = useApp()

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
      headerMode="screen"
      screenOptions={{
        header: () => null,
      }}
    >
      {routes}

      <Stack.Screen component={EditProfileNavigator} name={Routes.EditProfileNavigator} />

      <Stack.Screen
        name={Routes.UserSearch}
        options={{
          header: (props) => <UtilityHeader {...props} />,
        }}
      >
        {() => <UserSearchScreen />}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default RootNavigator
