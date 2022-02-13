import React, { useEffect, useMemo } from 'react'
import { Platform } from 'react-native'
import { useQuery } from '@apollo/client'
import { createStackNavigator } from '@react-navigation/stack'
import VersionNumber from 'react-native-version-number'

import systemSettingsQuery from 'graphql/queries/systemSettings.graphql'

import { Routes } from 'constants/navigation'

import { useApp } from 'services/app'
import { clear, useSession } from 'services/store/session'
import { useUserInfo } from 'services/store/userInfo'

import { MaintenanceScreen, ProgressScreen } from 'screens'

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

  const { data: systemSettingsData, loading: systemSettingsLoading } = useQuery(
    systemSettingsQuery,
    { fetchPolicy: 'network-only' },
  )

  useEffect(() => {
    if (authenticated && !pinSaved) {
      clear()
    }
  }, [authenticated, pinSaved])

  const routes = useMemo(() => {
    if (systemSettingsLoading) {
      return <Stack.Screen component={ProgressScreen} name={Routes.RootLoading} />
    }

    if (systemSettingsData?.systemSettings) {
      const maintenanceVersions = Platform.select({
        android: systemSettingsData.systemSettings.androidMaintenanceModeVersions,
        ios: systemSettingsData.systemSettings.iosMaintenanceModeVersions,
      }) as string[] | undefined
      if (maintenanceVersions?.includes(VersionNumber.appVersion) || true) {
        return <Stack.Screen component={MaintenanceScreen} name={Routes.RootMaintenance} />
      }
    }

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
  }, [authenticated, pinSaved, viewer, systemSettingsData, systemSettingsLoading])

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
