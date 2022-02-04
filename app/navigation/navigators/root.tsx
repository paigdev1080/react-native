import React, { useEffect, useMemo } from 'react'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import { useApp } from 'services/app'
import { clear, useSession } from 'services/store/session'
import { useUserInfo } from 'services/store/userInfo'

import AppGuideNavigator from './appGuide'
import AuthNavigator from './auth'
import ChannelJoinNavigator from './channelJoin'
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

    if (viewer && !viewer.onboardingCompleted) {
      return <Stack.Screen component={AppGuideNavigator} name={Routes.AppGuideNavigator} />
    }

    return (
      <>
        <Stack.Screen component={MainNavigator} name={Routes.MainNavigator} />
        <Stack.Screen component={ChannelJoinNavigator} name={Routes.ChannelJoinNavigator} />
      </>
    )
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
