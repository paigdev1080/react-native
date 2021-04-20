import React, { useCallback } from 'react'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import t from 'services/i18n'

import { ChatsScreen } from 'screens'

import { TitledHeader } from 'components/headers'

const Stack = createStackNavigator()

function ChatsNavigator() {
  const navigation = useNavigation()

  const handleChatSelect = useCallback(
    (channel) => {
      navigation.navigate(Routes.ChatNavigator, {
        screen: Routes.Chat,
        params: { channelId: channel?.id },
      })
    },
    [navigation],
  )

  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: (props) => <TitledHeader {...props} />,
      }}
    >
      <Stack.Screen
        name={Routes.Chats}
        options={{
          title: t('screen.chats.title'),
        }}
      >
        {(props) => <ChatsScreen {...props} onSelect={handleChatSelect} />}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default ChatsNavigator
