import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'

import TabsChatIcon from 'assets/images/tabs/chat.svg'
import TabsContactIcon from 'assets/images/tabs/contact.svg'
import TabsDefiIcon from 'assets/images/tabs/defi.svg'
import TabsSettingsIcon from 'assets/images/tabs/settings.svg'
import TabsWalletIcon from 'assets/images/tabs/wallet.svg'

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
      initialRouteName={Routes.SettingsNavigator /* TEMP */}
      tabBar={(props) => <MainTabBar {...props} />}
    >
      <Tab.Screen
        component={ChatNavigator}
        name={Routes.ChatNavigator}
        options={{
          tabBarLabel: s('chat'),
          tabBarIcon: ({ color }) => <TabsChatIcon fill={color} />,
        }}
      />

      <Tab.Screen
        component={ContactsNavigator}
        name={Routes.ContactNavigator}
        options={{
          tabBarLabel: s('contact'),
          tabBarIcon: ({ color }) => <TabsContactIcon fill={color} />,
        }}
      />

      <Tab.Screen
        component={WalletNavigator}
        name={Routes.WalletNavigator}
        options={{
          tabBarLabel: s('wallet'),
          tabBarIcon: ({ color }) => <TabsWalletIcon fill={color} />,
        }}
      />

      <Tab.Screen
        component={DeFiNavigator}
        name={Routes.DeFiNavigator}
        options={{
          tabBarLabel: s('defi'),
          tabBarIcon: ({ color }) => <TabsDefiIcon fill={color} />,
        }}
      />

      <Tab.Screen
        component={SettingsNavigator}
        name={Routes.SettingsNavigator}
        options={{
          tabBarLabel: s('settings'),
          tabBarIcon: ({ color }) => <TabsSettingsIcon fill={color} />,
        }}
      />
    </Tab.Navigator>
  )
}

export default TabsNavigator
