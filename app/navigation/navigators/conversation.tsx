import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'

import { ConversationScreen } from 'screens'

import { ConversationHeader } from 'components/headers'

const Stack = createStackNavigator()

function ConversationNavigator() {
  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: (props) => <ConversationHeader {...props} />,
      }}
    >
      <Stack.Screen
        name={Routes.Conversation}
        options={{
          title: t('screen.conversation.title'),
        }}
      >
        {(props) => <ConversationScreen {...props} />}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default ConversationNavigator
