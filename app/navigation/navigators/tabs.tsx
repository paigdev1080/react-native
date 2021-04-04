import React from 'react'
import { BottomTabNavigationOptions, createBottomTabNavigator } from '@react-navigation/bottom-tabs'

import { tabsChatIcon, tabsContactIcon, tabsSettingsIcon, tabsWalletIcon } from 'assets/images'

import { Routes } from 'constants/navigation'

import { useScopedI18n } from 'services/i18n'

import { MainTabBar } from 'components/tabBars'

import ChatsNavigator from './chats'
import ContactsNavigator from './contacts'
import SettingsNavigator from './settings'
import WalletNavigator from './wallet'

const Tab = createBottomTabNavigator()

function TabsNavigator() {
  const s = useScopedI18n('navigator.tabs.tab')

  return (
    <Tab.Navigator
      initialRouteName={Routes.ContactNavigator /* TEMP */}
      tabBar={(props) => <MainTabBar {...props} />}
    >
      <Tab.Screen
        component={ChatsNavigator}
        name={Routes.ChatsNavigator}
        options={
          {
            tabBarLabel: s('chat'),
            tabBarIconGlyph: tabsChatIcon,
            tabBarIconProps: {
              style: {
                width: 20,
                height: 20,
              },
            },
          } as BottomTabNavigationOptions // NOTE: temporary type casts
        }
      />

      <Tab.Screen
        component={ContactsNavigator}
        name={Routes.ContactNavigator}
        options={
          {
            tabBarLabel: s('contact'),
            tabBarIconGlyph: tabsContactIcon,
            tabBarIconProps: {
              style: {
                width: 20,
                height: 24,
              },
            },
          } as BottomTabNavigationOptions
        }
      />

      <Tab.Screen
        component={WalletNavigator}
        name={Routes.WalletNavigator}
        options={
          {
            tabBarLabel: s('wallet'),
            tabBarIconGlyph: tabsWalletIcon,
            tabBarIconProps: {
              style: {
                width: 21,
                height: 18,
              },
            },
          } as BottomTabNavigationOptions
        }
      />

      <Tab.Screen
        component={SettingsNavigator}
        name={Routes.SettingsNavigator}
        options={
          {
            tabBarLabel: s('settings'),
            tabBarIconGlyph: tabsSettingsIcon,
            tabBarIconProps: {
              style: {
                width: 22,
                height: 22,
              },
            },
          } as BottomTabNavigationOptions
        }
      />
    </Tab.Navigator>
  )
}

export default TabsNavigator
