import { createDrawerNavigator } from '@react-navigation/drawer'
import React from 'react'

import { Routes } from 'constants/navigation'

import { forPlatform } from 'services/picking'

import { LogoutCoordinator } from 'coordinators'

import { SideMenuScreen } from 'screens'

import TabsNavigator from './tabs'

const Drawer = createDrawerNavigator<MainStackParamList>()

const SWIPE_DISTANCE_MINIMUM = forPlatform({
  ios: 10,
  android: 5,
})

function MainNavigator() {
  return (
    <>
      <Drawer.Navigator
        backBehavior="initialRoute"
        drawerContent={(props) => <SideMenuScreen {...props} />}
        drawerPosition="right"
        drawerStyle={{
          width: '90%',
        }}
        edgeWidth={40}
        gestureHandlerProps={{
          activeOffsetX: [-SWIPE_DISTANCE_MINIMUM, SWIPE_DISTANCE_MINIMUM],
        }}
        initialRouteName={Routes.TabsNavigator}
        detachInactiveScreens
      >
        <Drawer.Screen component={TabsNavigator} name={Routes.TabsNavigator} />
      </Drawer.Navigator>

      <LogoutCoordinator />
    </>
  )
}

export default MainNavigator
