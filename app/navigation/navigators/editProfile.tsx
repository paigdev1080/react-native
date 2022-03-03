import React, { useCallback } from 'react'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import { SafeAreaView } from 'services/safeArea'

import { EditProfileScreen, EditStatusScreen } from 'screens'

import { MainHeader } from 'components/new/headers'

const Stack = createStackNavigator()

// TODO: localize
function EditProfileNavigator() {
  const navigation = useNavigation()

  const handleEditProfileStatusEdit = useCallback(() => {
    navigation.navigate(Routes.EditStatus)
  }, [navigation])

  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: (props) => <MainHeader {...props} />,
      }}
    >
      <Stack.Screen name={Routes.EditProfile} options={{ title: 'My profile' }}>
        {(props) => (
          <SafeAreaView bottom>
            <EditProfileScreen {...props} onStatusEdit={handleEditProfileStatusEdit} />
          </SafeAreaView>
        )}
      </Stack.Screen>
      <Stack.Screen name={Routes.EditStatus} options={{ title: 'Status message' }}>
        {(props) => (
          <SafeAreaView bottom>
            <EditStatusScreen {...props} onFinish={navigation.goBack} />
          </SafeAreaView>
        )}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default EditProfileNavigator
