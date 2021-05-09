import React, { useMemo } from 'react'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

// import { useApp } from 'services/app'
import { useSession } from 'services/store/session'
import { useUserInfo } from 'services/store/userInfo'

import { UserSearchScreen } from 'screens'

// import OnboardingNavigator from './onboarding'
import { UtilityHeader } from 'components/headers'

import AuthNavigator from './auth'
import MainNavigator from './main'

const Stack = createStackNavigator()

function RootNavigator() {
  const { authenticated } = useSession()
  const { pinSaved } = useUserInfo()

  // const { viewer } = useApp()

  const routes = useMemo(() => {
    if (!authenticated || !pinSaved) {
      return <Stack.Screen component={AuthNavigator} name={Routes.AuthNavigator} />
    }

    // if (viewer?.onboardingCompleted === false) {
    //   return <Stack.Screen component={OnboardingNavigator} name={Routes.OnboardingNavigator} />
    // }

    return <Stack.Screen component={MainNavigator} name={Routes.MainNavigator} />
  }, [authenticated, pinSaved])

  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: () => null,
      }}
    >
      {routes}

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
