import React, { useEffect, useMemo } from 'react'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import { useApp } from 'services/app'
import { clear, useSession } from 'services/store/session'
import { useUserInfo } from 'services/store/userInfo'

import AuthNavigator from './auth'
import GuideNavigator from './guide'
import MainNavigator from './main'
import MemoSetupNavigator from './memoSetup'

const Stack = createStackNavigator()

function RootNavigator() {
  const { viewer } = useApp()
  const { authenticated } = useSession()
  const { pinSaved } = useUserInfo()

  useEffect(() => {
    if (authenticated && !pinSaved) {
      clear()
    }
  }, [authenticated, pinSaved])

  const routes = useMemo(() => {
    if (!authenticated || !pinSaved) {
      return <Stack.Screen component={AuthNavigator} name={Routes.AuthNavigator} />
    }

    if (authenticated && viewer && !viewer.hasMemo) {
      return <Stack.Screen component={MemoSetupNavigator} name={Routes.MemoSetupNavigator} />
    }

    if (viewer && !viewer.onBoardingCompleted) {
      return <Stack.Screen component={GuideNavigator} name={Routes.GuideNavigator} />
    }

    return <Stack.Screen component={MainNavigator} name={Routes.MainNavigator} />
  }, [authenticated, pinSaved, viewer])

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
