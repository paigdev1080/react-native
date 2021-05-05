import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'

import { TransactionScreen } from 'screens'

import { GenericHeader } from 'components/headers'

const Stack = createStackNavigator()

function TransactionDetailNavigator() {
  const navigation = useNavigation()

  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: (props) => <GenericHeader {...props} onBack={navigation.goBack} />,
      }}
    >
      <Stack.Screen
        name={Routes.TransactionDetailRoot}
        options={{
          title: t('screen.transaction.title'),
        }}
      >
        {(props) => (
          <SafeAreaView backgroundColor="backgroundSecondary" bottom>
            <TransactionScreen {...props} onBack={navigation.goBack} />
          </SafeAreaView>
        )}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default TransactionDetailNavigator
