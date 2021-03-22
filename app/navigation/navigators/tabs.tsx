import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import React from 'react'

import { tabsChatIcon, tabsHomeIcon } from 'assets/images'

import { Routes } from 'constants/navigation'

import { useScopedI18n } from 'services/i18n'

import { MainTabBar } from 'components/tabBars'

import ChatNavigator from './chat'
import HomeNavigator from './home'

const Tab = createBottomTabNavigator()

function TabsNavigator() {
  const s = useScopedI18n('navigator.tabs.tab')

  return (
    <Tab.Navigator
      initialRouteName={Routes.HomeNavigator}
      tabBar={(props) => <MainTabBar {...props} />}
    >
      <Tab.Screen
        component={HomeNavigator}
        name={Routes.HomeNavigator}
        options={{
          tabBarLabel: s('home'),
          tabBarIconGlyph: tabsHomeIcon,
          tabBarIconProps: {
            style: {
              width: 20,
              height: 22,
            },
          },
        }}
      />

      <Tab.Screen
        component={ChatNavigator}
        name={Routes.ChatNavigator}
        options={{
          tabBarLabel: s('chat'),
          tabBarIconGlyph: tabsChatIcon,
          tabBarIconProps: {
            style: {
              width: 22,
              height: 22,
            },
          },
        }}
      />
    </Tab.Navigator>
  )
}

export default TabsNavigator
