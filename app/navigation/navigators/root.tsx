import React, { useMemo } from 'react'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import { useSession } from 'services/store/session'
import { useUserInfo } from 'services/store/userInfo'

import AuthNavigator from './auth'
import MainNavigator from './main'

const Stack = createStackNavigator()

function RootNavigator() {
  const { authenticated } = useSession()
  const { pinSaved } = useUserInfo()

  const routes = useMemo(() => {
    if (!authenticated || !pinSaved) {
      return <Stack.Screen component={AuthNavigator} name={Routes.AuthNavigator} />
    }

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
    </Stack.Navigator>
  )
}

export default RootNavigator
