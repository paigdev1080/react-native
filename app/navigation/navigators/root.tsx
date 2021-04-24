import React, { useMemo } from 'react'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

// import { useApp } from 'services/app'
import { useSession } from 'services/store/session'
import { getColor, useTheme } from 'services/theme'

import Utils from 'utils'

import { UserSearchScreen } from 'screens'

// import OnboardingNavigator from './onboarding'
import { SearchHeader } from 'components/headers'

import AuthNavigator from './auth'
import EditProfileNavigator from './editProfile'
import MainNavigator from './main'

const Stack = createStackNavigator()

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
      headerMode="screen"
      screenOptions={{
        header: () => null,
        cardStyle: {
          backgroundColor: getColor('background')({ theme }),
        },
      }}
    >
      {routes}

      <Stack.Screen component={EditProfileNavigator} name={Routes.EditProfileNavigator} />

      <Stack.Screen
        name={Routes.UserSearch}
        options={{
          header: (props) => (
            <SearchHeader
              {...props}
              formatValue={Utils.String.noSpaces}
              placeholder="Search by ID" // TODO: localize
            />
          ),
        }}
      >
        {(props) => <UserSearchScreen {...props} />}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default RootNavigator
