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

  const handleStakePress = useCallback(() => {
    navigation.navigate(Routes.DeFiDetail)
  }, [navigation])

  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: () => null,
      }}
    >
      <Stack.Screen name={Routes.DeFi}>
        {(props) => (
          <DeFiScreen {...props} onStakeCoin={handleStakeCoin} onStakePress={handleStakePress} />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default DeFiNavigator
