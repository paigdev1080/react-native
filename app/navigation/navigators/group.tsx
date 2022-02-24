import React, { useCallback } from 'react'
import { useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import { Routes } from 'constants/navigation'

import { useScopedI18n } from 'services/i18n'

import { CreateGroupMembersScreen, CreateGroupScreen } from 'screens'

import { RichTextHeader } from 'components/headers'

const Stack = createStackNavigator()

function GroupNavigator() {
  const navigation = useNavigation<any>()
  const s = useScopedI18n('screen.createConversation')

  const handleOpenConversation = useCallback(
    (channel?: Api.ChatChannel) => {
      navigation.popToTop() // TODO: hotfix for completely incorrect navigation structure
      navigation.navigate(Routes.ConversationNavigator, {
        screen: Routes.Conversation,
        params: { channelId: channel?.id },
      })
    },
    [navigation],
  )

  const handleMembersSelected = useCallback(
    (members: Api.Contact[]) => {
      navigation.navigate(Routes.CreateGroup, { members })
    },
    [navigation],
  )

  return (
    <Stack.Navigator headerMode="screen">
      <Stack.Screen
        name={Routes.CreateGroup}
        options={{
          header: (props) => <RichTextHeader {...props} />,
          title: s('phrase.createNewGroup'),
        }}
      >
        {(props) => <CreateGroupScreen {...props} onOpenConversation={handleOpenConversation} />}
      </Stack.Screen>

      <Stack.Screen
        name={Routes.CreateGroupMembers}
        options={{
          header: (props) => <RichTextHeader {...props} />,
          title: s('phrase.newGroup'),
        }}
      >
        {(props) => <CreateGroupMembersScreen {...props} onSelectMembers={handleMembersSelected} />}
      </Stack.Screen>
    </Stack.Navigator>
  )
}

export default GroupNavigator
