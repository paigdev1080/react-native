import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'

import { ConversationScreen } from 'screens'

import { GenericHeader } from 'components/headers'

const Stack = createStackNavigator()

function ChatNavigator() {
  const navigation = useNavigation()

  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: (props) => (
          <GenericHeader
            {...props}
            onBack={() => {
              navigation.goBack()
            }}
          />
        ),
      }}
    >
      <Stack.Screen
        name={Routes.Chat}
        options={{
          title: t('screen.conversation.title'),
        }}
      >
        {(props) => <ConversationScreen {...props} />}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default ChatNavigator
