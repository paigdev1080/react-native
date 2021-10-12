import React, { useCallback } from 'react'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import { DeFiScreen } from 'screens'

const Stack = createStackNavigator()

function DeFiNavigator() {
  const navigation = useNavigation()

  const handleStake = useCallback(() => {
    // NOTE: temp
    // navigation.navigate(Routes.DeFiSwap)
    // --
    navigation.navigate(Routes.DeFiStake)
  }, [navigation])

  const handleStakeSelect = useCallback(
    (stake: any) => {
      navigation.navigate(Routes.DeFiDetail, {
        stakeId: stake.id,
        // TODO: remove
        stake,
        // --
      })
    },
    [navigation],
  )

  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: () => null,
      }}
    >
      <Stack.Screen name={Routes.DeFi}>
        {(props) => (
          <DeFiScreen {...props} onStake={handleStake} onStakeSelect={handleStakeSelect} />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default DeFiNavigator
