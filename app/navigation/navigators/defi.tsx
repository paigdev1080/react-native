import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'

import { DeFiCountdownScreen } from 'screens'

import { TitledHeader } from 'components/headers'

const Stack = createStackNavigator()

function DeFiNavigator() {
  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: (props) => <TitledHeader extraHeight={44} {...props} />,
      }}
    >
      <Stack.Screen
        name={Routes.DeFiCountdown}
        options={{
          headerShown: false,
          title: t('screen.settings.title'),
        }}
      >
        {(props) => (
          <SafeAreaView top>
            <DeFiCountdownScreen {...props} />
          </SafeAreaView>
        )}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default DeFiNavigator
