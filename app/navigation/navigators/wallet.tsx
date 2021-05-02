import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'

import { WalletScreen } from 'screens'

import { TitledHeader } from 'components/headers'

const Stack = createStackNavigator()

function WalletNavigator() {
  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: (props) => <TitledHeader {...props} colorless />,
      }}
    >
      <Stack.Screen
        name={Routes.Wallet}
        options={{
          title: t('screen.wallet.title'),
        }}
      >
        {(props) => <WalletScreen {...props} />}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default WalletNavigator
