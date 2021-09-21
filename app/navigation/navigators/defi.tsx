import React, { useCallback } from 'react'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import { DeFiScreen } from 'screens'

const Stack = createStackNavigator()

function DeFiNavigator() {
  const navigation = useNavigation()

  const handleStakeCoin = useCallback(() => {
    navigation.navigate(Routes.DeFiSwap)
  }, [navigation])

  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: () => null,
      }}
    >
      <Stack.Screen name={Routes.DeFi}>
        {(props) => <DeFiScreen {...props} onStakeCoin={handleStakeCoin} />}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default DeFiNavigator
