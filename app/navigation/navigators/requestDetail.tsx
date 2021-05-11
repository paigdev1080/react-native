import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'

import { RequestScreen } from 'screens'

import { GenericHeader } from 'components/headers'

const Stack = createStackNavigator()

function RequestDetailNavigator() {
  const navigation = useNavigation()

  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: (props) => <GenericHeader {...props} onBack={navigation.goBack} />,
      }}
    >
      <Stack.Screen
        name={Routes.RequestDetailRoot}
        options={{
          title: t('screen.request.title'),
        }}
      >
        {(props) => (
          <SafeAreaView backgroundColor="backgroundSecondary" bottom>
            <RequestScreen {...props} onBack={navigation.goBack} />
          </SafeAreaView>
        )}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default RequestDetailNavigator
