import React from 'react'
import { createDrawerNavigator } from '@react-navigation/drawer'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import { forPlatform } from 'services/picking'

import { LogoutCoordinator } from 'coordinators'

import { SideMenuScreen } from 'screens'

import ConversationNavigator from './conversation'
import SendCoinsNavigator from './sendCoins'
import TabsNavigator from './tabs'

const Drawer = createDrawerNavigator()
const Stack = createStackNavigator()

const SWIPE_DISTANCE_MINIMUM = forPlatform({
  ios: 10,
  android: 5,
})

function DrawerNavigator() {
  return (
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
  )
}

function MainNavigator() {
  return (
    <>
      <Stack.Navigator headerMode="none">
        <Stack.Screen component={DrawerNavigator} name={Routes.TabsNavigator} />
        <Stack.Screen component={ConversationNavigator} name={Routes.ConversationNavigator} />
        <Stack.Screen component={SendCoinsNavigator} name={Routes.SendCoinsNavigator} />
      </Stack.Navigator>
      <LogoutCoordinator />
    </>
  )
}

export default MainNavigator
