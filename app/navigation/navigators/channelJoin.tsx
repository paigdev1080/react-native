import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import { SafeAreaView } from 'services/safeArea'

import { ChannelJoinScreen } from 'screens'

import { RichTextHeader } from 'components/headers'

const Stack = createStackNavigator()

function ChannelJoinNavigator() {
  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: (props) => <RichTextHeader {...props} />,
      }}
    >
      <Stack.Screen name={Routes.ChannelJoinRoot}>
        {(props) => (
          <SafeAreaView bottom>
            <ChannelJoinScreen {...props} />
          </SafeAreaView>
        )}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default ChannelJoinNavigator
