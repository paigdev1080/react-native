import React from 'react'
import { BottomTabNavigationOptions, createBottomTabNavigator } from '@react-navigation/bottom-tabs'

import {
  tabsChatIcon,
  tabsContactIcon,
  tabsDeFiIcon,
  tabsSettingsIcon,
  tabsWalletIcon,
} from 'assets/images'

import { Routes } from 'constants/navigation'

import { useScopedI18n } from 'services/i18n'

import { MainTabBar } from 'components/tabBars'

import ChatNavigator from './chat'
import ContactsNavigator from './contacts'
import DeFiNavigator from './defi'
import SettingsNavigator from './settings'
import WalletNavigator from './wallet'

const Tab = createBottomTabNavigator()

function TabsNavigator() {
  const s = useScopedI18n('navigator.tabs.tab')

  return (
    <Tab.Navigator
      initialRouteName={Routes.WalletNavigator /* TEMP */}
      tabBar={(props) => <MainTabBar {...props} />}
    >
      <Tab.Screen
        component={ChatNavigator}
        name={Routes.ChatNavigator}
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
        component={DeFiNavigator}
        name={Routes.DeFiNavigator}
        options={
          {
            tabBarLabel: s('defi'),
            tabBarIconGlyph: tabsDeFiIcon,
            tabBarIconProps: {
              style: {
                width: 24,
                height: 24,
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
