import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import { DeFiScreen } from 'screens'

const Stack = createStackNavigator()

function DeFiNavigator() {
  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: () => null,
      }}
    >
      <Stack.Screen name={Routes.Defi}>{(props) => <DeFiScreen {...props} />}</Stack.Screen>
    </Stack.Navigator>
  )
}

export default DeFiNavigator
