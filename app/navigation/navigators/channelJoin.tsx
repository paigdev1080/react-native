import React, { useCallback } from 'react'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'
import { ChatChannelKind } from 'constants/values'

import { SafeAreaView } from 'services/safeArea'

import { ChannelJoinScreen } from 'screens'

import { MainHeader } from 'components/new/headers'

const Stack = createStackNavigator()

function ChannelJoinNavigator() {
  const navigation = useNavigation<any>()

  const handleChannelJoinChannelOpen = useCallback(
    (channel: Api.ChatChannel) => {
      if (channel.kind === ChatChannelKind.Broadcast) {
        navigation.navigate(Routes.ChannelNavigator, {
          screen: Routes.Channel,
          params: { channelId: channel.id },
        })
      }
      if (channel.kind === ChatChannelKind.Group) {
        navigation.navigate(Routes.ConversationNavigator, {
          screen: Routes.Conversation,
          params: { channelId: channel.id },
        })
      }
    },
    [navigation],
  )

  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        header: (props) => <MainHeader {...props} />,
      }}
    >
      <Stack.Screen name={Routes.ChannelJoinRoot}>
        {(props) => (
          <SafeAreaView bottom>
            <ChannelJoinScreen {...props} onChannelOpen={handleChannelJoinChannelOpen} />
          </SafeAreaView>
        )}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default ChannelJoinNavigator
