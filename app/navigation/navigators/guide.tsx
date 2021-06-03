import React, { useCallback } from 'react'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import { useSafeAreaInsets } from 'services/safeArea'

const Stack = createStackNavigator()

function GuideNavigator() {
  const navigation = useNavigation()
  const insets = useSafeAreaInsets()

  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: () => null,
      }}
    >
      <Stack.Screen name={Routes.Guide}>{() => <></>}</Stack.Screen>
    </Stack.Navigator>
  )
}

export default GuideNavigator
