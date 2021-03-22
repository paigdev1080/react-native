import { createStackNavigator } from '@react-navigation/stack'
import React from 'react'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'
import { getColor, useTheme } from 'services/theme'

import { ChatScreen } from 'screens'

import { MainHeader } from 'components/headers'
import { Column } from 'components/ui'

const Stack = createStackNavigator<ChatStackParamList>()

function ChatNavigator() {
  const theme = useTheme()

  return (
    <Column stretch>
      <Stack.Navigator
        headerMode="screen"
        screenOptions={{
          cardStyle: {
            backgroundColor: getColor('background')({ theme }),
          },
          header: (props) => <MainHeader {...props} />,
        }}
      >
        <Stack.Screen
          name={Routes.Chat}
          options={{
            title: t('screen.chat.title'),
          }}
        >
          {() => <ChatScreen />}
        </Stack.Screen>
      </Stack.Navigator>
    </Column>
  )
}

export default ChatNavigator
